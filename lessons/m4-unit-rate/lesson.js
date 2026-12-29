/* CHỜ ĐỐI CHIẾU SGK
 * m4-unit-rate — Biết giá 3 cái, tìm giá 7 cái thế nào? (Toán 4 · Giải bài toán có lời văn).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function drawRowBoxes(n, y, label, fill, stroke, startX, w) {
    var out = '';
    var gap = 4;
    var bxW = Math.floor((w - gap * (n - 1)) / n);
    for (var i = 0; i < n; i++) {
      var x = startX + i * (bxW + gap);
      out += '<g class="obj-box"><rect x="' + x + '" y="' + y + '" width="' + bxW + '" height="38" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
      if (label) {
        out += '<text x="' + (x + bxW / 2) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">' + label + '</text>';
      }
      out += '</g>';
    }
    return out;
  }

  /* ---------- Hook: 3 cây bút chì giá 18 000 đồng, hỏi vì sao tìm 1 cây trước ---------- */
  var figHook = (function () {
    var s = '';
    s += drawRowBoxes(3, 24, '', '#fef3c7', AMBER, 30, 150);
    s += T(286, 42, '3 cây: 18 000 đ', '3 pencils: 18 000', { size: 22, weight: 800, fill: AMBER, enSize: 16 });
    s += drawRowBoxes(7, 108, '', '#dbeafe', BLUE, 30, 340);
    s += T(200, 174, '7 cây như thế: ? đồng', 'What do 7 pencils cost?', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    return card(s, 214);
  })();

  /* ---------- Chain (4 items): 3 khăn mặt 21 000 đồng -> 1 khăn 7 000 -> 5 khăn 35 000 ---------- */
  var picChain1 = (function () {
    var s = '';
    s += drawRowBoxes(3, 24, '7 000', '#dbeafe', BLUE, 50, 300);
    s += T(200, 100, '21 000 : 3 = 7 000 đồng', '21 000 ÷ 3 = 7 000 dong', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    s += T(200, 152, 'Bước 1: Tìm của 1 cái', 'Step 1: Find 1 item', { size: 20, weight: 700, fill: INK, enSize: 16 });
    return card(s, 188);
  })();

  var picChain2 = (function () {
    var s = '';
    s += drawRowBoxes(5, 24, '7 000', '#dcfce7', GREEN, 20, 360);
    s += T(200, 100, '7 000 × 5 = 35 000 đồng', '7 000 × 5 = 35 000 dong', { size: 22, weight: 800, fill: GREEN, enSize: 17 });
    s += T(200, 152, 'Bước 2: Nhân ra số cái cần tìm', 'Step 2: Multiply by count', { size: 20, weight: 700, fill: INK, enSize: 16 });
    return card(s, 188);
  })();

  var picChain3 = (function () {
    var s = '';
    s += '<rect x="30" y="18" width="340" height="62" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>';
    s += T(200, 46, 'Có 42 000 đồng → mua mấy khăn?', '42 000 dong → how many?', { size: 20, weight: 800, fill: AMBER, enSize: 16 });
    s += T(200, 118, '42 000 : 7 000 = 6 khăn', '42 000 ÷ 7 000 = 6 towels', { size: 22, weight: 800, fill: INK, enSize: 17 });
    return card(s, 158);
  })();

  /** Equal boxes next to boxes of different sizes: the method works only for the first kind. */
  function sameOrNot(x, y, k) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">';
    [0, 42, 84].forEach(function (dx) { g += '<rect x="' + dx + '" y="20" width="36" height="36" rx="5" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>'; });
    [[176, 20, 36], [218, 34, 22], [246, 4, 52]].forEach(function (r) { g += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[2] + '" rx="5" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>'; });
    return g + '</g>';
  }
  var picChain4 = (function () {
    var s = '<rect x="16" y="14" width="176" height="150" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/><rect x="208" y="14" width="176" height="150" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += sameOrNot(44, 24, 1);
    s += T(104, 116, 'Như nhau: dùng', 'All equal: use it', { size: 20, weight: 800, fill: GREEN, enSize: 16 });
    s += T(296, 116, 'Khác: không', 'Not equal: stop', { size: 20, weight: 800, fill: RED, enSize: 16 });
    return card(s, 178);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    s += drawRowBoxes(3, 22, '', '#dbeafe', BLUE, 30, 150);
    s += T(286, 40, '3 quyển: 24 000 đ', '3 books: 24 000', { size: 22, weight: 800, fill: BLUE, enSize: 16 });
    s += drawRowBoxes(7, 100, '', '#dcfce7', GREEN, 30, 340);
    s += T(200, 168, '7 quyển: ? đồng', '7 books: ? dong', { size: 22, weight: 800, fill: GREEN, enSize: 18 });
    return card(s, 206);
  })();

  var figC2 = (function () {
    var s = '';
    s += drawRowBoxes(5, 22, '', '#fef3c7', AMBER, 24, 210);
    s += T(312, 40, '45 viên', '45 sticks', { size: 22, weight: 800, fill: AMBER, enSize: 16 });
    s += '<rect x="24" y="96" width="352" height="58" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(200, 126, '72 viên → xếp mấy hộp?', '72 sticks → how many boxes?', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    return card(s, 174);
  })();

  var figP1 = (function () {
    var s = drawRowBoxes(4, 20, '', '#fef3c7', AMBER, 24, 150);
    s += T(290, 40, '4 túi: 20 kg', '4 bags: 20 kg', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += drawRowBoxes(6, 88, '', '#dcfce7', GREEN, 24, 226);
    s += T(322, 108, 'Đã xếp 6 túi', '6 bags on it', { size: 20, weight: 800, fill: GREEN, enSize: 16 });
    s += '<path d="M14,134 H260 M40,134 V140 M232,134 V140" stroke="' + SLATE + '" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="150" r="10" fill="#64748b"/><circle cx="222" cy="150" r="10" fill="#64748b"/>';
    s += T(200, 190, 'Xe chở nhiều nhất 45 kg', 'The cart holds 45 kg at most', { size: 22, weight: 800, fill: INK, enSize: 17 });
    return card(s, 224);
  })();

  var figP2 = (function () {
    var s = T(200, 38, '3 cái bánh mì: 36 000 đồng', '3 loaves: 36 000 dong', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += '<rect x="14" y="76" width="372" height="122" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += T(28, 106, '2 cái thêm', '2 more', { size: 20, weight: 700, fill: SLATE, enSize: 16, anchor: 'start' });
    s += '<text x="374" y="108" text-anchor="end" font-size="20" font-weight="800" fill="' + INK + '">36 000 × 2 = 72 000</text>';
    s += T(28, 162, '5 cái', 'All 5', { size: 20, weight: 700, fill: SLATE, enSize: 16, anchor: 'start' });
    s += '<text x="374" y="164" text-anchor="end" font-size="20" font-weight="800" fill="' + INK + '">36 000 + 72 000 = 108 000</text>';
    return card(s, 212);
  })();

  var figP3 = (function () {
    var s = '';
    s += '<rect x="20" y="20" width="170" height="128" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(105, 58, '3 gói đầu', 'First 3 packs', { size: 22, weight: 800, fill: BLUE, enSize: 16 });
    s += T(105, 112, '30 000 đồng', '30 000 dong', { size: 20, weight: 700, fill: INK, enSize: 16 });
    s += '<rect x="210" y="20" width="170" height="128" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(295, 58, 'Từ gói thứ 4', 'From pack 4', { size: 22, weight: 800, fill: RED, enSize: 16 });
    s += T(295, 112, 'được giảm giá', 'discounted', { size: 20, weight: 700, fill: INK, enSize: 16 });
    return card(s, 168);
  })();

  var figP4 = (function () {
    var s = '';
    s += '<rect x="18" y="20" width="174" height="134" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(105, 56, '4 gói như nhau', '4 equal packs', { size: 20, weight: 800, fill: GREEN, enSize: 16 });
    s += T(105, 114, 'mỗi gói 500 g', 'each is 500 g', { size: 20, weight: 700, fill: INK, enSize: 16 });
    s += '<rect x="208" y="20" width="174" height="134" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(295, 56, '4 bạn cao khác', '4 varied heights', { size: 20, weight: 800, fill: BLUE, enSize: 16 });
    s += T(295, 100, ['trung bình', '140 cm'], 'mean 140 cm', { size: 20, weight: 700, fill: INK, enSize: 16 });
    return card(s, 174);
  })();

  var figA1 = (function () {
    var s = '';
    s += '<g class="obj-bowl"><rect x="20" y="20" width="170" height="136" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>';
    s += T(105, 56, '4 người ăn', '4 servings', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += '<text x="105" y="122" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">320 g</text></g>';
    s += '<g class="obj-bowl"><rect x="210" y="20" width="170" height="136" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(295, 56, '10 người ăn', '10 servings', { size: 22, weight: 800, fill: GREEN, enSize: 17 });
    s += '<text x="295" y="122" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">? g</text></g>';
    return card(s, 176);
  })();

  var figA2 = (function () {
    var s = '';
    s += '<g class="obj-pack"><rect x="18" y="20" width="174" height="142" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(105, 54, 'Gói A: 4 hộp', 'Pack A: 4 cartons', { size: 20, weight: 800, fill: BLUE, enSize: 16 });
    s += T(105, 118, '32 000 đồng', '32 000 dong', { size: 22, weight: 800, fill: INK, enSize: 17 }) + '</g>';
    s += '<g class="obj-pack"><rect x="208" y="20" width="174" height="142" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(295, 54, 'Gói B: 6 hộp', 'Pack B: 6 cartons', { size: 20, weight: 800, fill: GREEN, enSize: 16 });
    s += T(295, 118, '42 000 đồng', '42 000 dong', { size: 22, weight: 800, fill: INK, enSize: 17 }) + '</g>';
    return card(s, 182);
  })();

  /* ---------- Summary 4-box map ---------- */
  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Tìm 1 cái', en: '1. Find 1', v2: 'chia cho số cái', e2: 'divide by the count', pic: 0 },
      { x: 204, y: 12, col: GREEN, bg: '#dcfce7', vi: '2. Nhiều cái', en: '2. Find many', v2: 'nhân lên', e2: 'multiply', pic: 1 },
      { x: 10, y: 214, col: AMBER, bg: '#fef3c7', vi: '3. Tìm số cái', en: '3. Find count', v2: 'chia tổng mới', e2: 'divide new total', pic: 2 },
      { x: 204, y: 214, col: RED, bg: '#fee2e2', vi: '4. Điều kiện', en: '4. Condition', v2: 'mỗi cái như nhau', e2: 'all items equal', pic: 3 }
    ];
    var bar = function (n, lit, x, y, w, c, mark) {
      var g = '';
      for (var i = 0; i < n; i++) g += '<rect x="' + (x + i * w / n) + '" y="' + y + '" width="' + (w / n - 4) + '" height="32" rx="5" fill="' + (i < lit ? c : '#ffffff') + '" stroke="' + INK + '" stroke-width="2"/>';
      return g + (mark ? '<text x="' + (x + w / 2) + '" y="' + (y + 26) + '" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">?</text>' : '');
    };
    var pics = [
      function (x, y) { return bar(3, 1, x, y, 154, '#60a5fa'); },
      function (x, y) { return bar(6, 6, x, y, 154, '#4ade80'); },
      function (x, y) { return bar(5, 0, x, y, 154, '#ffffff', true).replace(/fill="#ffffff"/g, 'fill="#fde68a" opacity="0.7"'); },
      function (x, y) { return sameOrNot(x, y - 6, 0.5); }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 });
      s += T(b.x + 93, b.y + 148, b.v2, b.e2, { size: 20, weight: 700, fill: INK, enSize: 16 });
      s += pics[b.pic](b.x + 18, b.y + 76);
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-unit-rate',
    version: 1,
    minutes: 25,
    summary: q('Giải bài toán rút về đơn vị: chia để tìm giá trị 1 phần trước, rồi nhân để tìm nhiều phần hoặc chia để tìm số phần, khi mỗi phần như nhau.',
      'Solve unitary method problems: divide to find 1 equal part first, then multiply for more parts or divide to find how many parts.'),

    terms: [
      { vi: 'rút về đơn vị', en: 'unitary method', note: q('tìm giá trị của một phần bằng nhau trước khi tính cho nhiều phần', 'finding the value of one equal part before computing for another count') },
      { vi: 'phần bằng nhau', en: 'equal parts', note: q('các vật có giá tiền, cân nặng hoặc lượng giống hệt nhau', 'items with the exact same price, mass, or amount') },
      { vi: 'giá trị một phần', en: 'unit value', note: q('số tiền, cân nặng hoặc lượng của đúng một cái', 'the price, mass, or amount of exactly one item') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 4: Bài toán liên quan đến rút về đơn vị', 'Grade 4 Maths: Unitary method word problems (Vietnamese)'),
        url: search('Toán lớp 4 bài toán liên quan đến rút về đơn vị') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tìm giá trị 1 phần trước khi tính nhiều phần (tiếng Anh)', 'Unitary method bar models for kids (English)'),
        url: search('unitary method word problems bar model primary maths') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Mẹ mua 3 cây bút chì giống hệt nhau hết 18 000 đồng. Bây giờ con cần tính tiền mua 7 cây bút chì loại đó.',
          'Mum buys 3 identical pencils for 18 000 dong. Now you need the cost of 7 pencils of the same kind.'),
        figure: { svg: figHook, alt: q('Thanh 3 ô biểu thị 3 cây bút chì giá 18 000 đồng và thanh 7 ô cần tìm giá.', 'Bar of 3 boxes showing 3 pencils for 18 000 dong and a 7-box bar to find.') },
        prompt: q('Vì sao bước đầu tiên nên tìm giá của 1 cây bút chì?', 'Why should the first step find the price of 1 pencil?'),
        options: [
          { text: q('Biết 1 cây thì nhân ra mấy cây cũng được', 'Knowing 1 lets us multiply any count') },
          { text: q('Vì mua lẻ 1 cây luôn rẻ hơn mua 3 cây', 'Because buying 1 is always cheaper') },
          { text: q('Vì cửa hàng chỉ bán lẻ từng cây một', 'Because the shop sells them one by one') }
        ],
        answer: 0,
        reveal: q('Khi mọi cây bút đều có giá như nhau, chỉ cần chia để biết giá 1 cây, rồi nhân với 7 là ra ngay tiền 7 cây.',
          'When all pencils share the same price, dividing gives 1 pencil’s price, then multiplying by 7 gives the cost of 7.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Thanh chia phần:** bấm tách từng phần để tìm giá trị 1 phần trước, rồi chỉnh số phần để giải; sau đó vào **Đoán trước**.',
          '**Equal-parts bar:** split the bar to find 1 part first, adjust the count to solve, then open **Predict**.'),
        widget: 'm4-unit-rate/bars',
        tasks: [
          { id: 't-forward', auto: true, text: q('Giải đúng ít nhất **1 đề tính tổng** của nhiều phần.', 'Solve at least **1 task** finding the total of more parts.') },
          { id: 't-inverse', auto: true, text: q('Giải đúng ít nhất **1 đề tìm số phần** từ tổng mới.', 'Solve at least **1 task** finding how many parts from a new total.') },
          { id: 't-predict', auto: true, text: q('Vào mục **Đoán trước**, chọn dự đoán rồi xem hình 4 thùng nước.', 'Open **Predict**, choose your guess, and view the 4 water tubs.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Hai bước rút về một phần', 'Two steps through one equal part'), items: [
            { svg: picChain1, alt: q('Thanh 3 ô tổng 21 000 đồng chia 3 được mỗi ô 7 000 đồng.', 'Three-part bar of 21 000 dong divided by 3 gives 7 000 per part.'),
              text: q('Biết nhiều cái như nhau thì chia để tìm của một cái.', 'With equal items, divide first to find one item.') },
            { svg: picChain2, alt: q('Thanh 5 ô mỗi ô 7 000 đồng nhân 5 được 35 000 đồng.', 'Five-part bar of 7 000 each times 5 gives 35 000 dong.'),
              text: q('Có của một cái rồi thì nhân ra số cái cần tìm.', 'Once you know one item, multiply by the new count.') },
            { svg: picChain3, alt: q('Có 42 000 đồng chia cho 7 000 đồng mỗi khăn được 6 khăn.', '42 000 dong divided by 7 000 per towel gives 6 towels.'),
              text: q('Muốn tìm số cái thì lấy tổng mới chia cho một cái.', 'To find how many items, divide the new total by one.') },
            { svg: picChain4, alt: q('Khung lưu ý: chỉ dùng khi mỗi cái như nhau, không dùng khi giảm giá hoặc khác cỡ.', 'Note box: only valid when every item is identical, not with discounts or different sizes.'),
              text: q('Cách này chỉ đúng khi mỗi cái có giá trị như nhau.', 'This method only works when every item is identical.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Mua thêm 4 cái thì chỉ cộng thêm 4 vào số tiền cũ.”** Sai rồi! Mỗi cái mới có giá riêng, nên phải tìm giá 1 cái rồi nhân lên.',
            '**“Buying 4 more items just adds 4 to the old price.”** Wrong! Each new item has its own price, so find 1 item first and multiply.') },

          { type: 'check', question: { id: 'm4ur-c1', type: 'mcq',
            prompt: q('Mua 3 quyển vở như nhau hết 24 000 đồng. Mua 7 quyển vở loại đó hết bao nhiêu?',
              '3 identical notebooks cost 24 000 dong. How much do 7 of the same notebooks cost?'),
            figure: { svg: figC1, alt: q('Thanh 3 ô biểu thị 3 quyển vở giá 24 000 đồng và thanh 7 ô hỏi tổng tiền.', '3-box bar for 24 000 dong and a 7-box bar asking the total cost.') },
            options: [
              { text: q('56 000 đồng', '56 000 dong'), correct: true, feedback: { vi: 'Đúng rồi. Một quyển giá 8 000 đồng, nên 7 quyển là 56 000 đồng.', en: 'Right. One notebook is 8 000 dong, so 7 notebooks cost 56 000 dong.' } },
              { text: q('28 000 đồng', '28 000 dong'), feedback: { vi: 'Mua thêm 4 quyển mà chỉ thêm 4 000 đồng thì mỗi quyển thêm giá bao nhiêu?', en: 'If 4 more notebooks add only 4 000 dong, what would each extra one cost?' } },
              { text: q('48 000 đồng', '48 000 dong'), feedback: { vi: 'Số tiền này chỉ đủ cho 6 quyển vở. Con đếm lại thanh dưới có mấy ô.', en: 'That amount only pays for 6 notebooks. Recount the boxes in the bottom bar.' } }
            ],
            explain: q('Giá 1 quyển là 24 000 chia 3 bằng 8 000 đồng. Giá 7 quyển là 8 000 nhân 7 bằng 56 000 đồng.',
              'One notebook costs 24 000 divided by 3, or 8 000 dong. Seven notebooks cost 56 000 dong.') } },

          { type: 'check', question: { id: 'm4ur-c2', type: 'mcq',
            prompt: q('Xếp đều 45 viên phấn vào 5 hộp. Có 72 viên phấn thì xếp được mấy hộp như thế?', '45 sticks of chalk fill 5 equal boxes. How many boxes do 72 sticks fill?'),
            figure: { svg: figC2, alt: q('Thanh 5 hộp chứa 45 viên phấn và khung hỏi 72 viên xếp được mấy hộp.', '5-box bar holding 45 sticks of chalk and a box asking how many boxes 72 sticks fill.') },
            options: [
              { text: q('9 hộp', '9 boxes'), feedback: q('Số 9 là số viên phấn trong một hộp. Đề hỏi số viên hay số hộp?', '9 is the number of sticks in one box. Does the question ask for sticks or boxes?') },
              { text: q('8 hộp', '8 boxes'), correct: true, feedback: q('Đúng rồi. Mỗi hộp có 9 viên, nên 72 viên xếp vừa đủ 8 hộp.', 'Right. Each box holds 9 sticks, so 72 sticks fill 8 boxes.') },
              { text: q('32 hộp', '32 boxes'), feedback: q('Thêm 27 viên phấn thì có cần thêm tới 27 hộp không?', 'Do 27 more sticks really need 27 more boxes?') }
            ],
            explain: q('Mỗi hộp có 45 chia 5 bằng 9 viên phấn. Vậy 72 viên xếp được 72 chia 9 bằng 8 hộp.', 'Each box holds 45 divided by 5, or 9 sticks. So 72 sticks fill 72 divided by 9, or 8 boxes.') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Tìm 1 cái bằng phép chia; 2. Tính nhiều cái bằng phép nhân; 3. Tìm số cái lấy tổng mới chia 1 cái; 4. Chỉ đúng khi mỗi cái như nhau.',
            '4-box summary: 1. Divide for 1; 2. Multiply for many; 3. New total divided by 1 for count; 4. Only when items are equal.'),
          caption: q('Bốn điều cần nhớ khi giải bài toán rút về đơn vị.', 'Four key ideas for unitary method problems.') },
        keyPoints: [
          { svg: picChain1, alt: q('Chia tổng cho số cái để tìm giá trị 1 cái.', 'Divide total by count to find 1 item.'),
            text: q('Bước đầu: chia để tìm của 1 cái.', 'First step: divide to find 1 item.') },
          { svg: picChain2, alt: q('Nhân giá trị 1 cái với số cái cần tìm.', 'Multiply 1 item by the needed count.'),
            text: q('Tìm tổng mới: lấy 1 cái nhân lên.', 'New total: multiply 1 item up.') },
          { svg: picChain3, alt: q('Chia tổng mới cho giá trị 1 cái để ra số cái.', 'Divide new total by 1 item for count.'),
            text: q('Tìm số cái: tổng mới chia 1 cái.', 'Find count: divide new total by 1.') },
          { svg: picChain4, alt: q('Điều kiện mỗi cái phải giống nhau.', 'Condition that all items are equal.'),
            text: q('Chỉ dùng khi mỗi cái như nhau.', 'Use only when all items match.') }
        ],
        links: [
          { lesson: 'm4-average', note: q('Ở bài Trung bình cộng, các phần ban đầu khác nhau rồi chia đều; còn ở bài này, mỗi cái vốn đã bằng nhau thật sự.', 'In averages, unequal parts are shared evenly; here every item is truly equal.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 'm4ur-p1', type: 'mcq', kind: 'compute',
            prompt: q('4 túi gạo như nhau nặng 20 kg. Xe đẩy chở nhiều nhất 45 kg và đã xếp 6 túi như thế. Xếp thêm được nhiều nhất mấy túi nữa?', '4 equal bags of rice weigh 20 kg. A cart holds at most 45 kg and already has 6 of these bags. How many more bags can go on, at most?'),
            figure: { svg: figP1, alt: q('Bốn túi gạo nặng 20 kg; xe đẩy chở nhiều nhất 45 kg, đã xếp 6 túi.', 'Four bags weigh 20 kg; the cart holds at most 45 kg and has 6 bags on it.') },
            options: [
              { text: q('9 túi', '9 bags'), feedback: q('Đây là số túi xe chở được cả thảy. Trên xe đã có túi nào chưa?', 'That is how many bags the cart holds in all. Are there any on it already?') },
              { text: q('3 túi', '3 bags'), correct: true, feedback: q('Đúng rồi. Mỗi túi 5 kg, xe chở được 9 túi, mà đã có 6 túi.', 'Right. Each bag is 5 kg, so the cart holds 9 bags, and 6 are on it already.') },
              { text: q('5 túi', '5 bags'), feedback: q('Số này ra từ 45 trừ 20. Nhưng trên xe đang có 4 túi hay 6 túi?', 'This comes from 45 take away 20. But does the cart have 4 bags on it, or 6?') }
            ],
            explain: q('Một túi nặng 20 chia 4 bằng 5 kg. Xe chở được 45 chia 5 bằng 9 túi. Đã xếp 6 túi nên xếp thêm được 3 túi.', 'One bag weighs 20 divided by 4, or 5 kg. The cart holds 45 divided by 5, or 9 bags. With 6 on it, 3 more can go on.') },

          { id: 'm4ur-p2', type: 'mcq', kind: 'find-error',
            prompt: q('3 cái bánh mì như nhau giá 36 000 đồng. Bình tính tiền 5 cái như trong hình. Bình nhầm ở đâu?', '3 equal loaves cost 36 000 dong. Binh works out the cost of 5 loaves as shown. Where is Binh’s mistake?'),
            figure: { svg: figP2, alt: q('Bình viết: 2 cái thêm là 36 000 nhân 2 bằng 72 000; 5 cái là 36 000 cộng 72 000 bằng 108 000.', 'Binh writes: 2 more is 36 000 times 2, which is 72 000; all 5 is 36 000 plus 72 000, which is 108 000.') },
            options: [
              { text: q('Coi 36 000 đồng là giá của một cái bánh', 'Took 36 000 dong as the price of one loaf'), correct: true, feedback: q('Đúng rồi. 36 000 đồng là giá của 3 cái. Mỗi cái chỉ 12 000 đồng.', 'Right. 36 000 dong is for 3 loaves. Each loaf is only 12 000 dong.') },
              { text: q('Không được tính riêng 2 cái mua thêm', 'Should not work out the 2 extra loaves alone'), feedback: q('Tính riêng 2 cái rồi cộng vào vẫn được, miễn là giá mỗi cái đúng. Con xem lại các số.', 'Working out 2 extra loaves and adding is fine, if the price of each is right. Check the numbers.') },
              { text: q('Phải lấy 3 cộng 5, chứ không phải thêm 2', 'Should do 3 plus 5, not add 2'), feedback: q('Có 3 cái rồi, cần đủ 5 cái thì mua thêm mấy cái?', 'You have 3 and need 5 in all. How many more do you buy?') }
            ],
            explain: q('Một cái giá 36 000 chia 3 bằng 12 000 đồng. Hai cái thêm là 24 000 đồng, nên 5 cái là 60 000 đồng.', 'One loaf costs 36 000 divided by 3, or 12 000 dong. Two more cost 24 000 dong, so 5 loaves cost 60 000 dong.') },

          { id: 'm4ur-p3', type: 'mcq', kind: 'what-if',
            prompt: q('3 gói kẹo đầu giá 30 000 đồng. Nếu từ gói thứ 4 trở đi được giảm giá, lấy giá 1 gói đầu nhân 6 có ra đúng tiền 6 gói không?', 'The first 3 packs of sweets cost 30 000 dong. If packs from the 4th on are cheaper, does 6 times the price of a first pack give the cost of 6 packs?'),
            figure: { svg: figP3, alt: q('Hai khung: 3 gói đầu giá 30 000 đồng; từ gói thứ 4 được giảm giá.', 'Two boxes: first 3 packs 30 000 dong; packs from the 4th on are discounted.') },
            options: [
              { text: q('Có, vì 6 gói gấp đôi 3 gói', 'Yes, as 6 packs is double 3 packs'), feedback: q('Số gói thì gấp đôi. Nhưng 3 gói sau có giá bằng 3 gói đầu không?', 'The number of packs doubles. But do the next 3 packs cost as much as the first 3?') },
              { text: q('Không, vì giá các gói không như nhau', 'No, as the packs do not all cost the same'), correct: true, feedback: q('Đúng rồi. Các gói sau rẻ hơn, nên nhân đều sẽ ra nhiều tiền hơn thật.', 'Right. The later packs are cheaper, so multiplying gives more than the real cost.') },
              { text: q('Không, vì cách này chỉ dùng cho tối đa 3 gói', 'No, as this only works for up to 3 packs'), feedback: q('Nếu gói nào cũng một giá thì nhân cho 6, cho 10 có được không?', 'If every pack had the same price, could you multiply by 6 or by 10?') }
            ],
            explain: q('Tìm giá 1 cái rồi nhân lên chỉ đúng khi mọi cái cùng giá. Ở đây từ gói thứ 4 rẻ hơn, nên phải tính riêng.', 'Finding 1 and multiplying works only when all items cost the same. Here packs from the 4th on are cheaper, so work them out separately.') },

          { id: 'm4ur-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Trung bình: 4 gói muối như nhau nặng 2 000 g (mỗi gói 500 g); 4 bạn cao khác nhau có trung bình 140 cm. Hai số ấy khác nhau thế nào?',
              'Connecting to averages: 4 equal salt packs weigh 2 000 g (500 g each); 4 varied pupils average 140 cm. How do 500 g and 140 cm differ?'),
            figure: { svg: figP4, alt: q('So sánh 4 gói muối như nhau mỗi gói 500 g và 4 bạn cao khác nhau trung bình 140 cm.', 'Comparing 4 equal 500 g salt packs and 4 pupils of varied heights averaging 140 cm.') },
            options: [
              { text: q('Cả hai đều là số đo thật của từng cái', 'Both are exact measures of each item'), feedback: { vi: 'Với 4 bạn cao khác nhau, có phải bạn nào cũng cao đúng 140 cm không?', en: 'With 4 pupils of different heights, is every pupil really 140 cm tall?' } },
              { text: q('500 g là cân thật, 140 cm là chia đều', '500 g is real mass; 140 cm is shared'), correct: true, feedback: { vi: 'Đúng rồi. Mỗi gói muối thật sự nặng 500 g, còn 140 cm chỉ là mức san đều đại diện.', en: 'Exactly. Every salt pack truly weighs 500 g, while 140 cm is only an evened-out mean.' } },
              { text: q('Cả hai đều chỉ là số chia đều ra', 'Both are only shared-out numbers'), feedback: { vi: 'Đặt riêng một gói muối lên cân thì cân chỉ bao nhiêu?', en: 'Put a single salt pack on the scales. What would they show?' } }
            ],
            explain: q('Ở bài rút về đơn vị, 500 g là cân nặng thật của từng gói muối. Ở bài Trung bình, 140 cm là số chia đều của các bạn cao khác nhau.',
              'In the unitary method, 500 g is each pack’s real mass; in averages, 140 cm is an evened-out value across varied heights.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Khi đổi công thức nấu ăn hoặc đi chợ so hai gói hàng khác số lượng, tìm giá trị của 1 phần giúp con quyết định rất nhanh.',
          'When scaling a recipe or comparing two different pack sizes at the shop, finding 1 unit helps you decide fast.'),
        questions: [
          { id: 'm4ur-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Công thức nấu canh chua cho 4 người cần 320 g cá. Nấu cho 10 người ăn như thế cần bao nhiêu gam cá?',
              'A soup recipe for 4 people needs 320 g of fish. How many grams of fish are needed for 10 people?'),
            figure: { svg: figA1, alt: q('So sánh 4 người ăn cần 320 g cá và 10 người ăn cần bao nhiêu gam cá.', 'Comparing 4 servings needing 320 g of fish and 10 servings asking how many grams.') },
            options: [
              { text: q('800 g', '800 g'), correct: true, feedback: { vi: 'Chính xác. Một phần ăn cần 80 g cá, nên 10 người cần 800 g cá.', en: 'Exactly. One serving takes 80 g of fish, so 10 servings need 800 g.' } },
              { text: q('3 200 g', '3 200 g'), feedback: { vi: '320 g là phần cá của mấy người? Con thử lại xem mỗi người sẽ ăn bao nhiêu.', en: 'How many people is 320 g for? Check how much each person would then eat.' } },
              { text: q('326 g', '326 g'), feedback: { vi: 'Vậy 6 người thêm vào, mỗi người chỉ được 1 g cá. Con thấy có hợp lí không?', en: 'Then each of the 6 extra people gets just 1 g of fish. Does that seem right?' } }
            ],
            explain: q('Một người cần 320 chia 4 bằng 80 g cá. Mười người cần 80 nhân 10 bằng 800 g cá.',
              'One person needs 320 divided by 4, or 80 g of fish. Ten people need 80 times 10, or 800 g.') },

          { id: 'm4ur-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Gói A có 4 hộp sữa giá 32 000 đồng; gói B có 6 hộp sữa cùng loại giá 42 000 đồng. Gói nào rẻ hơn tính theo mỗi hộp?',
              'Pack A has 4 milk cartons for 32 000 dong; Pack B has 6 identical cartons for 42 000 dong. Which pack costs less per carton?'),
            figure: { svg: figA2, alt: q('Gói A gồm 4 hộp giá 32 000 đồng và gói B gồm 6 hộp giá 42 000 đồng.', 'Pack A with 4 cartons for 32 000 dong and Pack B with 6 cartons for 42 000 dong.') },
            options: [
              { text: q('Gói A rẻ hơn vì tổng tiền ít hơn', 'Pack A is cheaper with a lower total'), feedback: { vi: 'Hai gói có số hộp khác nhau. Con tìm giá 1 hộp ở từng gói rồi mới so.', en: 'The packs hold different counts. Find the price of 1 carton in each pack first.' } },
              { text: q('Hai gói có giá mỗi hộp bằng nhau', 'Both packs cost the same per carton'), feedback: { vi: 'Con thử tìm giá một hộp ở từng gói xem có bằng nhau không.', en: 'Find the price of one carton in each pack. Are they the same?' } },
              { text: q('Gói B rẻ hơn tính theo mỗi hộp', 'Pack B costs less per single carton'), correct: true, feedback: { vi: 'Đúng rồi. Gói A là 8 000 đồng mỗi hộp, còn gói B chỉ 7 000 đồng mỗi hộp nên rẻ hơn.', en: 'Right. Pack A is 8 000 dong per carton while Pack B is 7 000 dong, so Pack B is cheaper.' } }
            ],
            explain: q('Gói A: 32 000 chia 4 bằng 8 000 đồng mỗi hộp. Gói B: 42 000 chia 6 bằng 7 000 đồng mỗi hộp. Vậy gói B rẻ hơn.',
              'Pack A is 8 000 dong per carton; Pack B is 7 000 dong per carton. So Pack B is cheaper per carton.') }
        ],
        mission: q('**Thử ở nhà:** khi đi siêu thị cùng bố mẹ, chọn hai lốc sữa cùng loại nhưng khác số hộp, tính giá 1 hộp của mỗi lốc để xem lốc nào lợi hơn.',
          '**Try at home:** at the shop with your parents, pick two milk packs of different sizes and find the price of 1 carton in each to compare.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-step1', front: q('Biết giá 3 cái giống nhau, bước đầu để tìm giá 7 cái là gì?', 'Given the price of 3 equal items, what is step 1 to find 7?'),
            back: q('Chia tổng tiền cho 3 để tìm giá của 1 cái.', 'Divide the total price by 3 to find the price of 1 item.') },
          { id: 'r-step2', front: q('Sau khi biết giá 1 cái, làm thế nào tìm giá 7 cái?', 'After finding 1 item’s price, how do you find 7 items?'),
            back: q('Lấy giá của 1 cái nhân với 7.', 'Multiply the price of 1 item by 7.') },
          { id: 'r-inv', front: q('Biết giá 1 cái và tổng tiền mới, làm sao tìm mua được mấy cái?', 'Knowing 1 item’s price and a new total, how do you find the count?'),
            back: q('Lấy tổng tiền mới chia cho giá của 1 cái.', 'Divide the new total by the price of 1 item.') },
          { id: 'r-cond', front: q('Khi nào KHÔNG dùng được cách rút về đơn vị?', 'When can you NOT use the unitary method?'),
            back: q('Khi các vật khác cỡ, khác giá hoặc có khuyến mãi giảm giá theo số lượng.', 'When items differ in size or price, or when discounts change the unit price.') },
          { id: 'r-cmp', front: q('Muốn so hai gói khác số lượng xem gói nào rẻ hơn, ta làm gì?', 'How do you compare two packs with different item counts?'),
            back: q('Tính giá của 1 cái ở từng gói rồi so sánh hai số đó.', 'Find the price of 1 item in each pack, then compare them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
