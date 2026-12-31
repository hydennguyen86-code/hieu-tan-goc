/* CHỜ ĐỐI CHIẾU SGK
 * m4-smart-calc — Đổi chỗ, nhóm lại: tính sao cho nhanh? (Toán 4 · Tính chất của phép cộng và phép nhân).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook figure: Chocolate bar 4 × 12 snapped into 4 × 10 and 4 × 2 ---------- */
  var figHook = (function () {
    var s = '', r, c;
    for (r = 0; r < 4; r++) {
      for (c = 0; c < 10; c++) {
        var x = 22 + c * 24, y = 42 + r * 24;
        s += '<rect x="' + x + '" y="' + y + '" width="22" height="22" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>' +
          '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="14" height="14" rx="2" fill="#92400e"/>';
      }
      for (c = 0; c < 2; c++) {
        var rx = 286 + c * 24, ry = 42 + r * 24;
        s += '<rect x="' + rx + '" y="' + ry + '" width="22" height="22" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>' +
          '<rect x="' + (rx + 4) + '" y="' + (ry + 4) + '" width="14" height="14" rx="2" fill="#b45309"/>';
      }
    }
    s += '<path d="M274,34 L270,66 L278,96 L271,146" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 4"/>';
    s += '<text x="142" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">4 × 10</text>';
    s += '<text x="310" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">4 × 2</text>';
    s += T(200, 178, 'Bẻ thanh sô-cô-la làm hai mảnh', 'Snap the bar into two pieces', { size: 22, weight: 800, fill: INK });
    return card(s, 222);
  })();

  /* ---------- Chain (4 visual cards) ---------- */
  /** Two number bars in one order, then in the other: the same total length. */
  function swapBars(x, y, w, h, fs) {
    var a = Math.round(w * 0.36), g = '';
    [[x, a, '#bfdbfe', BLUE, '36', y], [x + a, w - a, '#bbf7d0', GREEN, '64', y], [x, w - a, '#bbf7d0', GREEN, '64', y + h + 8], [x + w - a, a, '#bfdbfe', BLUE, '36', y + h + 8]].forEach(function (r) {
      g += '<rect x="' + r[0] + '" y="' + r[5] + '" width="' + r[1] + '" height="' + h + '" rx="5" fill="' + r[2] + '" stroke="' + r[3] + '" stroke-width="2.5"/>';
      if (fs) g += '<text x="' + (r[0] + r[1] / 2) + '" y="' + (r[5] + h / 2 + fs * 0.36) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="' + r[3] + '">' + r[4] + '</text>';
    });
    return g;
  }
  var picChain1 = (function () {
    return card(swapBars(50, 18, 300, 42, 24) + T(200, 144, 'Đổi chỗ, tổng không đổi', 'Swapped, same total', { size: 22, weight: 800, fill: INK }), 180);
  })();

  /** Three factor cards; an arc joins the two that make 100. */
  function pairCards(cx, y, w, h, gap, fs) {
    var g = '', x0 = cx - (3 * w + 2 * gap) / 2;
    ['5', '9', '20'].forEach(function (n, i) {
      var x = x0 + i * (w + gap), on = i !== 1;
      g += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (on ? '#bbf7d0' : '#ffffff') + '" stroke="' + (on ? GREEN : '#94a3b8') + '" stroke-width="2.5"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * 0.36) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="' + INK + '">' + n + '</text>';
    });
    var l = x0 + w / 2, r = x0 + 2.5 * w + 2 * gap;
    return g + '<path d="M' + l + ',' + (y - 3) + ' Q' + cx + ',' + (y - h * 0.9) + ' ' + r + ',' + (y - 3) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/>';
  }
  var picChain2 = (function () {
    var s = pairCards(200, 58, 72, 50, 28, 24);
    s += '<text x="150" y="91" text-anchor="middle" font-size="22" font-weight="800" fill="' + SLATE + '">×</text><text x="250" y="91" text-anchor="middle" font-size="22" font-weight="800" fill="' + SLATE + '">×</text>';
    s += T(200, 144, '5 × 20 = 100, rồi 100 × 9', '5 × 20 = 100, then 100 × 9', { size: 22, weight: 800, fill: INK });
    return card(s, 180);
  })();

  /** Dots in rows, cut after column "cut". */
  function dots(x, y, rows, cols, cut, step, r) {
    var g = '';
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) g += '<circle cx="' + (x + j * step + (j >= cut ? step / 2 : 0)) + '" cy="' + (y + i * step) + '" r="' + r + '" fill="' + (j < cut ? '#60a5fa' : '#fbbf24') + '" stroke="' + (j < cut ? BLUE : AMBER) + '" stroke-width="1.3"/>';
    var lx = x + cut * step - step / 4;
    return g + '<line x1="' + lx + '" y1="' + (y - step * 0.8) + '" x2="' + lx + '" y2="' + (y + (rows - 0.2) * step) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 4"/>';
  }
  var picChain3 = (function () {
    var s = dots(40, 58, 3, 15, 10, 22, 8);
    s += '<text x="139" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">3 × 10</text><text x="315" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">3 × 5</text>';
    s += '<text x="200" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">3 × (10 + 5) = 3 × 10 + 3 × 5</text>';
    return card(s, 172);
  })();

  var picChain4 = (function () {
    var s = '';
    s += '<rect x="24" y="20" width="352" height="120" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(200, 58, 'Trừ và chia không đổi chỗ', 'Never swap in − or ÷', { size: 22, weight: 800, fill: RED });
    s += '<text x="200" y="116" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">30 − 12  ≠  12 − 30</text>';
    return card(s, 160);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    var nums = ['48', '35', '52', '65'];
    for (var i = 0; i < 4; i++) {
      var x = 26 + i * 94;
      s += '<rect x="' + x + '" y="30" width="66" height="54" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
      s += '<text x="' + (x + 33) + '" y="65" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + nums[i] + '</text>';
      if (i < 3) s += '<text x="' + (x + 80) + '" y="65" text-anchor="middle" font-size="22" font-weight="800" fill="' + SLATE + '">+</text>';
    }
    s += T(200, 124, 'Ghép cặp nào ra tròn trăm?', 'Which pairs make 100?', { size: 22, weight: 800, fill: BLUE });
    return card(s, 168);
  })();

  var figC2 = (function () {
    var s = '';
    var nums = ['25', '13', '4'];
    for (var i = 0; i < 3; i++) {
      var x = 44 + i * 116;
      s += '<rect x="' + x + '" y="30" width="84" height="54" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
      s += '<text x="' + (x + 42) + '" y="65" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + nums[i] + '</text>';
      if (i < 2) s += '<text x="' + (x + 100) + '" y="65" text-anchor="middle" font-size="22" font-weight="800" fill="' + SLATE + '">×</text>';
    }
    s += T(200, 124, 'Nhóm hai số nào trước?', 'Which two pair first?', { size: 22, weight: 800, fill: GREEN });
    return card(s, 168);
  })();

  var figP1 = (function () {
    var s = '', r, c;
    for (r = 0; r < 4; r++) {
      var y = 56 + r * 32;
      s += '<rect x="18" y="' + y + '" width="364" height="24" rx="7" fill="#854d0e" opacity="0.2"/>';
      for (c = 0; c < 10; c++) {
        var fx = 32 + c * 20;
        s += '<circle cx="' + fx + '" cy="' + (y + 12) + '" r="6" fill="#facc15" stroke="#ca8a04" stroke-width="1.2"/>' +
          '<circle cx="' + fx + '" cy="' + (y + 12) + '" r="2" fill="#92400e"/>';
      }
      for (c = 0; c < 6; c++) {
        var wx = 256 + c * 20;
        s += '<circle cx="' + wx + '" cy="' + (y + 12) + '" r="6" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
          '<circle cx="' + wx + '" cy="' + (y + 12) + '" r="2" fill="#eab308"/>';
      }
    }
    s += '<line x1="238" y1="50" x2="238" y2="184" stroke="' + GREEN + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    s += T(124, 24, '10 cây vàng', '10 yellow', { size: 20, weight: 800, fill: AMBER });
    s += T(318, 24, '6 cây trắng', '6 white', { size: 20, weight: 800, fill: BLUE });
    s += T(200, 208, '4 luống hoa giống nhau', '4 identical beds', { size: 22, weight: 700, fill: INK });
    return card(s, 240);
  })();

  var figP2 = (function () {
    var s = '';
    s += '<rect x="20" y="18" width="360" height="52" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>';
    s += '<text x="200" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">298 + 2 = 300</text>';
    s += '<rect x="20" y="82" width="360" height="76" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(200, 112, 'Minh viết: 300 + 145 = 445', 'Minh writes: 300 + 145 = 445', { size: 22, weight: 800, fill: RED });
    s += T(200, 192, 'Kết quả đúng chưa?', 'Is the answer right?', { size: 22, weight: 800, fill: INK });
    return card(s, 236);
  })();

  var figP3 = (function () {
    var s = '';
    s += '<rect x="20" y="22" width="360" height="54" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="200" y="57" text-anchor="middle" font-size="23" font-weight="800" fill="' + BLUE + '">64 − 26 + 14</text>';
    s += '<rect x="20" y="92" width="360" height="54" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += '<text x="200" y="127" text-anchor="middle" font-size="23" font-weight="800" fill="' + RED + '">64 − (26 + 14) ?</text>';
    s += T(200, 180, 'Hai cách viết có bằng nhau?', 'Are both expressions equal?', { size: 22, weight: 800, fill: INK });
    return card(s, 222);
  })();

  var figP4 = (function () {
    var s = '<rect x="76" y="44" width="160" height="96" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/><rect x="236" y="44" width="92" height="96" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<text x="156" y="34" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">a</text><text x="282" y="34" text-anchor="middle" font-size="24" font-weight="800" fill="' + AMBER + '">3</text><text x="52" y="100" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">5</text>';
    s += T(200, 172, 'Cả hình có 5 × (a + 3) ô', 'The whole has 5 × (a + 3) squares', { size: 22, weight: 700, fill: INK });
    return card(s, 206);
  })();

  var figA1 = (function () {
    var s = '';
    var items = [
      { x: 18, y: 20, bg: '#dcfce7', col: GREEN, vi: 'Rau', en: 'Greens', p: '14 000' },
      { x: 208, y: 20, bg: '#fef3c7', col: AMBER, vi: 'Trứng', en: 'Eggs', p: '28 000' },
      { x: 18, y: 112, bg: '#e0f2fe', col: BLUE, vi: 'Hành', en: 'Onions', p: '6 000' },
      { x: 208, y: 112, bg: '#fee2e2', col: RED, vi: 'Thịt', en: 'Pork', p: '42 000' }
    ];
    items.forEach(function (it) {
      s += '<rect x="' + it.x + '" y="' + it.y + '" width="174" height="80" rx="12" fill="' + it.bg + '" stroke="' + it.col + '" stroke-width="2"/>';
      s += T(it.x + 87, it.y + 30, it.vi, it.en, { size: 20, weight: 800, fill: it.col });
      s += '<text x="' + (it.x + 87) + '" y="' + (it.y + 74) + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">' + it.p + '</text>';
    });
    s += T(200, 218, 'Đơn vị: đồng', 'Unit: dong', { size: 20, weight: 700, fill: SLATE });
    return card(s, 256);
  })();

  var figA2 = (function () {
    var s = '', r, c;
    for (r = 0; r < 8; r++) {
      for (c = 0; c < 12; c++) {
        s += '<rect x="' + (22 + c * 15) + '" y="' + (44 + r * 16) + '" width="11" height="11" rx="2.5" fill="#3b82f6"/>';
      }
      for (c = 0; c < 8; c++) {
        s += '<rect x="' + (246 + c * 15) + '" y="' + (44 + r * 16) + '" width="11" height="11" rx="2.5" fill="#f59e0b"/>';
      }
    }
    s += '<text x="110" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">8 × 12</text>';
    s += '<text x="304" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">8 × 8</text>';
    s += T(200, 198, 'Hai khu cùng có 8 hàng ghế', 'Both sections share 8 rows', { size: 22, weight: 800, fill: INK });
    return card(s, 240);
  })();

  /* ---------- Summary 4-box map ---------- */
  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Đổi chỗ', en: '1. Swap', v2: 'chỉ với + hoặc ×', e2: 'only + or ×', pic: swapBars(28, 82, 150, 22, 0) },
      { x: 204, y: 12, col: GREEN, bg: '#dcfce7', vi: '2. Nhóm tròn', en: '2. Group', v2: 'cặp ra 10, 100', e2: 'make 10 or 100', pic: pairCards(297, 96, 42, 36, 12, 20) },
      { x: 10, y: 214, col: AMBER, bg: '#fef3c7', vi: '3. Nhân tổng', en: '3. Split sum', v2: 'nhân từng phần', e2: 'multiply each part', pic: dots(32, 296, 3, 8, 5, 18, 6.5) },
      { x: 204, y: 214, col: RED, bg: '#fee2e2', vi: '4. Tránh sai', en: '4. Watch out', v2: 'không đổi − và ÷', e2: 'no swap in −, ÷', pic: '<text x="297" y="322" text-anchor="middle" font-size="44" font-weight="800" fill="' + RED + '">−  ÷</text>' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 22, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 156, b.v2, b.e2, { size: 20, weight: 700, fill: INK });
      s += b.pic;
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-smart-calc',
    version: 1,
    minutes: 25,
    summary: q('Đổi chỗ, nhóm cặp làm tròn và nhân một số với một tổng để tính nhẩm nhanh phép cộng, phép nhân.',
      'Swap, group round pairs, and multiply by a sum to calculate addition and multiplication quickly.'),

    terms: [
      { vi: 'đổi chỗ (giao hoán)', en: 'swapping (commutative)', note: q('đổi vị trí hai số trong phép cộng hoặc nhân mà kết quả không đổi', 'changing the order of two numbers in + or × keeps the same result') },
      { vi: 'nhóm lại (kết hợp)', en: 'grouping (associative)', note: q('gộp cặp làm tròn chục, trăm, nghìn trước để tính nhanh', 'pairing numbers that make round tens, hundreds, or thousands first') },
      { vi: 'nhân với một tổng', en: 'multiplying by a sum', note: q('nhân số đó với từng số hạng rồi cộng các tích lại', 'multiplying the number by each part of the sum, then adding') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 4: Tính chất giao hoán, kết hợp và nhân một số với một tổng', 'Grade 4 Maths: Properties of addition and multiplication (Vietnamese)'),
        url: search('Toán lớp 4 tính chất giao hoán kết hợp nhân một số với một tổng') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tính nhẩm nhanh nhờ đổi chỗ và tách hình chữ nhật (tiếng Anh)', 'Mental maths using commutative and distributive rules (English)'),
        url: search('commutative associative distributive property primary maths') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Minh có thanh sô-cô-la gồm 4 hàng, mỗi hàng 12 ô. Minh bẻ thanh thành hai mảnh: 4 × 10 ô và 4 × 2 ô.',
          'Minh has a chocolate bar of 4 rows of 12 squares. Minh snaps it into two pieces: 4 × 10 and 4 × 2.'),
        figure: { svg: figHook, alt: q('Thanh sô-cô-la 4 hàng 12 cột được bẻ thành hai mảnh 4 × 10 và 4 × 2.', 'A 4 by 12 chocolate bar snapped into two pieces of 4 × 10 and 4 × 2.') },
        prompt: q('Vì sao tính số ô từng mảnh rồi cộng lại vẫn đúng bằng cả thanh ban đầu?',
          'Why does counting each piece and adding still give the whole bar?'),
        options: [
          { text: q('Vì mỗi mảnh đều có 12 ô vuông', 'Because each piece has 12 squares') },
          { text: q('Vì bẻ ra không mất hay thêm ô nào', 'Because snapping adds or loses none') },
          { text: q('Vì phép nhân luôn ra số tròn chục', 'Because multiplying makes round tens') }
        ],
        answer: 1,
        reveal: q('Bẻ thanh chỉ tách 12 cột thành 10 cột và 2 cột, không mất ô nào nên 4 × 10 + 4 × 2 vẫn bằng 4 × 12.',
          'Snapping only splits 12 columns into 10 and 2 without losing any square, so 4 × 10 + 4 × 2 equals 4 × 12.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Ghép cặp & Cắt hình:** chạm 2 thẻ để ghép cặp làm tròn, thử cắt hình chữ nhật, rồi đoán phép tính không đổi chỗ được.',
          '**Pair & Split:** tap 2 cards to make round pairs, split a rectangle into two parts, then predict which swap fails.'),
        widget: 'm4-smart-calc/pairs',
        tasks: [
          { id: 't-pairs', auto: true, text: q('Trong **Ghép cặp**, làm xong một bài theo cách có nhiều bước ra số tròn nhất.', 'In **Pair up**, finish one set in the way with the most round steps.') },
          { id: 't-rect', auto: true, text: q('Cắt một hình chữ nhật và chọn đúng tích hai phần trong **Cắt hình chữ nhật**.', 'Split a rectangle and pick both part products in **Split rectangle**.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán đổi chỗ**, chọn dự đoán trước rồi xem hình kiểm chứng.', 'Open **Guess the swap**, pick your guess first, then view the picture.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Bốn quy tắc tính nhanh', 'Four rules for fast calculation'), items: [
            { svg: picChain1, alt: q('Hai thanh 36 và 64 đổi chỗ, tổng độ dài vẫn bằng nhau.', 'Bars of 36 and 64 swapped, with the same total length.'),
              text: q('Chỉ có cộng hoặc nhân thì đổi chỗ vẫn bằng nhau.', 'With only + or ×, swapping keeps the same answer.') },
            { svg: picChain2, alt: q('Ba thẻ 5, 9, 20; cung xanh nối 5 với 20 thành 100.', 'Three cards 5, 9, 20; a green arc joins 5 and 20 to make 100.'),
              text: q('Nhóm cặp ra số tròn chục, trăm, nghìn để nhẩm nhanh.', 'Pair numbers making round tens, hundreds, or thousands first.') },
            { svg: picChain3, alt: q('Ba hàng 15 chấm tách thành 3 × 10 và 3 × 5.', 'Three rows of 15 dots split into 3 × 10 and 3 × 5.'),
              text: q('Nhân một số với tổng bằng nhân từng số hạng rồi cộng.', 'Multiply by each term in the sum, then add both.') },
            { svg: picChain4, alt: q('Khung cảnh báo 30 − 12 khác 12 − 30.', 'Warning card showing 30 − 12 is not 12 − 30.'),
              text: q('Phép trừ và phép chia tuyệt đối không đổi chỗ được.', 'Subtraction and division can never be swapped.') }
          ] },

          { type: 'callout', kind: 'tip', text: q('Đổi chỗ là **giao hoán**, nhóm lại là **kết hợp**. Chỉ cần nhớ tìm cặp làm tròn trước để tính nhanh.',
            'Swapping is **commutative**; grouping is **associative**. Just spot round pairs first to compute quickly.') },

          { type: 'callout', kind: 'myth', text: q('**“Phải tính từ trái sang phải mới đúng.”** Sai! Khi chỉ có + hoặc chỉ có ×, đổi thứ tự vẫn ra đúng kết quả.',
            '**“You must compute left to right.”** Wrong! With only + or only ×, changing order keeps the same answer.') },

          { type: 'check', question: { id: 'm4sc-c1', type: 'mcq',
            prompt: q('Cách nhóm nào giúp tính nhẩm 48 + 35 + 52 + 65 nhanh nhất?',
              'Which grouping makes 48 + 35 + 52 + 65 easiest to calculate?'),
            figure: { svg: figC1, alt: q('Bốn thẻ số 48, 35, 52, 65 nối bằng dấu cộng.', 'Four number cards 48, 35, 52, 65 joined by plus signs.') },
            options: [
              { text: q('(48 + 52) + (35 + 65)', '(48 + 52) + (35 + 65)'), correct: true, feedback: { vi: 'Đúng rồi. Ghép 48 + 52 = 100 và 35 + 65 = 100 nên cộng nhẩm ra ngay 200.', en: 'Right. Pairing 48 + 52 = 100 and 35 + 65 = 100 gives 200 straight away.' } },
              { text: q('(48 + 35) + (52 + 65)', '(48 + 35) + (52 + 65)'), feedback: { vi: 'Nhóm kiểu này ra 83 + 117, chưa có cặp nào tròn trăm ngay.', en: 'That gives 83 + 117, with no round hundred yet.' } },
              { text: q('(48 + 65) + (35 + 52)', '(48 + 65) + (35 + 52)'), feedback: { vi: 'Chữ số hàng đơn vị 8 + 5 và 5 + 2 đều chưa tròn chục.', en: 'Neither 8 + 5 nor 5 + 2 makes a round ten.' } }
            ],
            explain: q('Nhóm (48 + 52) = 100 và (35 + 65) = 100 giúp tính nhẩm ra ngay 200.',
              'Grouping (48 + 52) = 100 and (35 + 65) = 100 gives 200 mentally.') } },

          { type: 'check', question: { id: 'm4sc-c2', type: 'mcq',
            prompt: q('Cách nhóm nào giúp tính nhẩm 25 × 13 × 4 nhanh nhất?',
              'Which grouping makes 25 × 13 × 4 easiest to calculate?'),
            figure: { svg: figC2, alt: q('Ba thẻ số 25, 13, 4 nối bằng dấu nhân.', 'Three number cards 25, 13, 4 joined by multiplication signs.') },
            options: [
              { text: q('(25 × 13) × 4', '(25 × 13) × 4'), feedback: { vi: 'Con nhẩm 25 × 13 có nhanh không? Tìm cặp nhân ra số tròn trăm.', en: 'Is 25 × 13 quick to do in your head? Look for a pair that makes a round hundred.' } },
              { text: q('25 × (13 × 4)', '25 × (13 × 4)'), feedback: { vi: '13 × 4 = 52 chưa phải số tròn trăm.', en: '13 × 4 = 52 is not a round hundred.' } },
              { text: q('(25 × 4) × 13', '(25 × 4) × 13'), correct: true, feedback: { vi: 'Chính xác. 25 × 4 = 100, rồi 100 × 13 = 1 300 rất gọn.', en: 'Exactly. 25 × 4 = 100, then 100 × 13 = 1 300 easily.' } }
            ],
            explain: q('Vì 25 × 4 = 100 nên nhóm (25 × 4) × 13 giúp nhẩm nhanh ra 1 300.',
              'Since 25 × 4 = 100, grouping (25 × 4) × 13 gives 1 300 at once.') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Đổi chỗ với + hoặc ×; 2. Nhóm tròn 10, 100; 3. Nhân một số với tổng; 4. Không đổi chỗ trong − và ÷.',
            '4-box summary: 1. Swap in + or ×; 2. Group round 10, 100; 3. Multiply by a sum; 4. Never swap − or ÷.'),
          caption: q('Bốn điều cần nhớ để tính nhanh mà vẫn đúng.', 'Four key ideas for fast, accurate calculation.') },
        keyPoints: [
          { svg: picChain1, alt: q('Đổi chỗ hai số trong phép cộng.', 'Swapping two numbers in addition.'),
            text: q('Chỉ có + hoặc ×: đổi chỗ được.', 'Only + or ×: swapping works.') },
          { svg: picChain2, alt: q('Ghép 5 × 20 = 100 trước.', 'Pairing 5 × 20 = 100 first.'),
            text: q('Ghép cặp tròn chục, trăm trước.', 'Pair round tens and hundreds first.') },
          { svg: picChain3, alt: q('Tách các hàng chấm thành hai phần.', 'Splitting rows of dots into two parts.'),
            text: q('Nhân tổng: nhân từng số rồi cộng.', 'Multiply each term, then add.') },
          { svg: picChain4, alt: q('Cảnh báo không đổi chỗ trong phép trừ.', 'Warning not to swap in subtraction.'),
            text: q('Trừ và chia: không đổi chỗ.', 'Subtraction and division: never swap.') }
        ],
        links: [
          { lesson: 'm4-expressions', note: q('Ở bài Biểu thức chứa chữ, a + b luôn bằng b + a dù thay a, b bằng số nào.', 'In Expressions with letters, a + b always equals b + a for any numbers.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 'm4sc-p1', type: 'mcq', kind: 'compute',
            prompt: q('Vườn có 4 luống hoa, mỗi luống gồm 10 cây vàng và 6 cây trắng. Có tất cả bao nhiêu cây hoa?',
              'A garden has 4 flowerbeds, each with 10 yellow and 6 white flowers. How many flowers in total?'),
            figure: { svg: figP1, alt: q('Bốn luống hoa, mỗi luống có 10 bông vàng bên trái và 6 bông trắng bên phải.', 'Four flowerbeds, each showing 10 yellow daisies on the left and 6 white on the right.') },
            options: [
              { text: q('46 cây hoa', '46 flowers'), feedback: { vi: 'Con mới tính cây trắng của một luống. Còn các luống khác thì sao?', en: 'You counted the white flowers of one bed only. What about the other beds?' } },
              { text: q('64 cây hoa', '64 flowers'), correct: true, feedback: { vi: 'Đúng rồi. 4 × (10 + 6) = 4 × 10 + 4 × 6 = 40 + 24 = 64 cây.', en: 'Right. 4 × (10 + 6) = 4 × 10 + 4 × 6 = 40 + 24 = 64 flowers.' } },
              { text: q('20 cây hoa', '20 flowers'), feedback: { vi: 'Con đang cộng 4 + 10 + 6 thay vì nhân số luống với số cây mỗi luống.', en: 'You added 4 + 10 + 6 instead of multiplying beds by flowers per bed.' } }
            ],
            explain: q('Mỗi luống có 10 + 6 cây nên 4 luống có 4 × 10 + 4 × 6 = 40 + 24 = 64 cây.',
              'Each bed has 10 + 6 flowers, so 4 beds have 4 × 10 + 4 × 6 = 40 + 24 = 64 flowers.') },

          { id: 'm4sc-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Để tính 298 + 145, Minh thêm 2 vào 298 thành 300 rồi viết 300 + 145 = 445. Minh sai ở đâu?',
              'To compute 298 + 145, Minh adds 2 to 298 to get 300 and writes 300 + 145 = 445. What went wrong?'),
            figure: { svg: figP2, alt: q('Hai khung ghi 298 + 2 = 300 và Minh viết 300 + 145 = 445.', 'Two boxes showing 298 + 2 = 300 and Minh writing 300 + 145 = 445.') },
            options: [
              { text: q('Quên trừ lại 2 đã thêm', 'Forgot to take back 2'), correct: true, feedback: { vi: 'Chính xác. Đã thêm 2 để làm tròn 300 thì cuối cùng phải trừ lại 2: 445 − 2 = 443.', en: 'Exactly. After adding 2 to reach 300, subtract 2 back: 445 − 2 = 443.' } },
              { text: q('Cần cộng thêm 2 ở cuối', 'Needs to add 2 at end'), feedback: { vi: '300 đã lớn hơn 298 là 2 rồi, cộng thêm 2 sẽ càng lệch thêm.', en: '300 is already 2 bigger than 298; adding 2 again makes it further off.' } },
              { text: q('Không được làm tròn 298', 'Cannot round 298 first'), feedback: { vi: 'Làm tròn 298 thành 300 là cách hay, chỉ cần nhớ bù trừ lại phần đã thêm.', en: 'Rounding 298 to 300 is smart, as long as you compensate at the end.' } }
            ],
            explain: q('Khi thêm 2 vào 298 thành 300, tổng tăng thêm 2 nên phải trừ lại 2: 445 − 2 = 443.',
              'Adding 2 to 298 increases the sum by 2, so you must subtract 2 back: 445 − 2 = 443.') },

          { id: 'm4sc-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Từ 64 + 26 + 14, nếu đổi dấu thành 64 − 26 + 14 thì viết 64 − (26 + 14) có đúng không?',
              'If 64 + 26 + 14 becomes 64 − 26 + 14, is 64 − (26 + 14) still equal?'),
            figure: { svg: figP3, alt: q('So sánh hai biểu thức 64 − 26 + 14 và 64 − (26 + 14).', 'Comparing 64 − 26 + 14 with 64 − (26 + 14).') },
            options: [
              { text: q('Đúng, vì 26 + 14 tròn 40', 'Yes, 26 + 14 makes 40'), feedback: { vi: 'Con tính thử từng biểu thức rồi so hai kết quả.', en: 'Work out each expression and compare the two results.' } },
              { text: q('Đúng, vì vẫn là ba số ấy', 'Yes, same three numbers'), feedback: { vi: 'Ba số vẫn thế, nhưng số 14 được cộng hay bị trừ ở mỗi cách viết?', en: 'The numbers are the same, but is 14 added or taken away in each one?' } },
              { text: q('Sai, vì 14 đang được cộng', 'No, because 14 is added'), correct: true, feedback: { vi: 'Đúng rồi. 64 − 26 + 14 = 52, còn 64 − (26 + 14) = 24 vì đã trừ nhầm cả 14.', en: 'Right. 64 − 26 + 14 = 52, while 64 − (26 + 14) = 24 because 14 was subtracted.' } }
            ],
            explain: q('64 − 26 + 14 = 52; còn đặt ngoặc sau dấu trừ thành 64 − 40 = 24 là sai vì biến + 14 thành − 14.',
              '64 − 26 + 14 = 52, whereas 64 − (26 + 14) = 24 is wrong because + 14 became − 14.') },

          { id: 'm4sc-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Biểu thức chứa chữ: với mọi số a, biểu thức nào luôn bằng 5 × (a + 3)?', 'Connecting to Expressions with letters: for any number a, which one always equals 5 × (a + 3)?'),
            figure: { svg: figP4, alt: q('Hình chữ nhật cao 5, chia thành phần rộng a và phần rộng 3.', 'A rectangle 5 high, split into a part a wide and a part 3 wide.') },
            options: [
              { text: q('5 × a + 3', '5 × a + 3'), feedback: q('Trong hình, phần bên phải rộng 3 và cao 5. Phần ấy có mấy ô?', 'In the picture, the right part is 3 wide and 5 high. How many squares is that?') },
              { text: q('5 × a × 3', '5 × a × 3'), feedback: q('Con thử a = 1 vào cả hai biểu thức rồi so kết quả.', 'Put a = 1 into both expressions and compare the results.') },
              { text: q('5 × a + 5 × 3', '5 × a + 5 × 3'), correct: true, feedback: q('Đúng rồi. Số 5 nhân với a, rồi nhân với 3, sau đó cộng lại.', 'Right. Multiply 5 by a and 5 by 3, then add.') }
            ],
            explain: q('Hình có phần trái 5 × a ô và phần phải 5 × 3 ô, nên 5 × (a + 3) = 5 × a + 5 × 3 với mọi số a.', 'The left part has 5 × a squares and the right part 5 × 3, so 5 × (a + 3) = 5 × a + 5 × 3 for any a.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Khi đi chợ cộng tiền nhiều món hay đếm ghế ở hội trường, ghép cặp tròn và gộp hàng giúp con tính rất nhanh.',
          'When adding shopping prices or counting seats in a hall, round pairs and shared rows speed up your maths.'),
        questions: [
          { id: 'm4sc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Lan mua rau 14 000 đồng, trứng 28 000 đồng, hành 6 000 đồng và thịt 42 000 đồng. Tổng hết bao nhiêu?',
              'Lan’s family buys greens for 14 000 dong, eggs 28 000, onions 6 000, and pork 42 000. What is the total?'),
            figure: { svg: figA1, alt: q('Bốn thẻ giá tiền ở chợ: rau 14 000 đồng, trứng 28 000 đồng, hành 6 000 đồng, thịt 42 000 đồng.', 'Four market price tags: greens 14 000, eggs 28 000, onions 6 000, pork 42 000 dong.') },
            options: [
              { text: q('90 000 đồng', '90 000 dong'), correct: true, feedback: { vi: 'Đúng rồi. Ghép (14 000 + 6 000) + (28 000 + 42 000) = 20 000 + 70 000 = 90 000 đồng.', en: 'Right. Pair (14 000 + 6 000) + (28 000 + 42 000) = 20 000 + 70 000 = 90 000 dong.' } },
              { text: q('80 000 đồng', '80 000 dong'), feedback: { vi: 'Con cộng lại hai món đắt nhất, để ý số nhớ sang hàng chục nghìn.', en: 'Add the two dearest items again and watch the ten thousand you carry.' } },
              { text: q('96 000 đồng', '96 000 dong'), feedback: { vi: 'Con thử tìm hai món có giá cộng lại ra tròn chục nghìn.', en: 'Look for two items whose prices add to a round ten thousand.' } }
            ],
            explain: q('Ghép cặp tròn chục nghìn: (14 000 + 6 000) + (28 000 + 42 000) = 20 000 + 70 000 = 90 000 đồng.',
              'Pair round ten-thousands: (14 000 + 6 000) + (28 000 + 42 000) = 20 000 + 70 000 = 90 000 dong.') },

          { id: 'm4sc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Hội trường có hai khu, khu nào cũng 8 hàng: khu A mỗi hàng 12 ghế, khu B mỗi hàng 8 ghế. Có tất cả bao nhiêu ghế?', 'A hall has two sections of 8 rows each: section A has 12 seats in a row, section B has 8. How many seats are there altogether?'),
            figure: { svg: figA2, alt: q('Khu A xếp 8 × 12 ghế, khu B xếp 8 × 8 ghế.', 'Section A with 8 × 12 seats and section B with 8 × 8 seats.') },
            options: [
              { text: q('96 ghế', '96 seats'), feedback: q('Đó mới là số ghế của khu A.', 'That is only the seats in section A.') },
              { text: q('160 ghế', '160 seats'), correct: true, feedback: q('Đúng rồi. Hai khu chung 8 hàng nên 8 × (12 + 8) = 8 × 20 = 160 ghế.', 'Right. Both have 8 rows, so 8 × (12 + 8) = 8 × 20 = 160 seats.') },
              { text: q('104 ghế', '104 seats'), feedback: q('Con mới cộng một hàng của khu B. Khu B có mấy hàng?', 'You added just one row of section B. How many rows does it have?') }
            ],
            explain: q('Hai khu cùng có 8 hàng nên gộp lại: 8 × 12 + 8 × 8 = 8 × (12 + 8) = 8 × 20 = 160 ghế.', 'Both have 8 rows, so join them: 8 × 12 + 8 × 8 = 8 × (12 + 8) = 8 × 20 = 160 seats.') }
        ],
        mission: q('**Thử ở nhà:** khi xem hóa đơn siêu thị có 4 món, thử tìm cặp giá cộng ra tròn chục nghìn trước rồi mới cộng tổng.',
          '**Try at home:** on a 4-item shop receipt, spot pairs that add to round ten-thousands first before finding the total.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-swap', front: q('Phép tính nào cho phép đổi chỗ các số mà kết quả không đổi?', 'Which operations keep the same answer when numbers swap?'),
            back: q('Phép cộng (+) và phép nhân (×).', 'Addition (+) and multiplication (×).') },
          { id: 'r-group', front: q('Để tính nhẩm nhanh một tổng hoặc tích nhiều số, ta tìm gì trước?', 'To compute a long sum or product fast, what do you look for first?'),
            back: q('Tìm cặp cộng ra 10, 100, 1 000 hoặc nhân ra 100 (như 25 × 4, 5 × 20).', 'Pairs that add to 10, 100, 1 000 or multiply to 100 (like 25 × 4, 5 × 20).') },
          { id: 'r-dist', front: q('Muốn nhân một số với một tổng, ta làm thế nào?', 'How do you multiply a number by a sum?'),
            back: q('Nhân số đó với từng số hạng rồi cộng hai tích lại: a × (b + c) = a × b + a × c.', 'Multiply by each term and add: a × (b + c) = a × b + a × c.') },
          { id: 'r-factor', front: q('Khi hai tích có chung một thừa số (như 9 × 13 + 9 × 7), làm sao tính gọn?', 'When two products share a factor (like 9 × 13 + 9 × 7), how do you simplify?'),
            back: q('Đặt thừa số chung ra ngoài dấu ngoặc: 9 × (13 + 7) = 9 × 20 = 180.', 'Pull the shared factor outside brackets: 9 × (13 + 7) = 9 × 20 = 180.') },
          { id: 'r-warn', front: q('Phép trừ và phép chia có đổi chỗ hay nhóm bừa qua dấu trừ được không?', 'Can you swap in subtraction or division, or group blindly across −?'),
            back: q('Không! Đổi chỗ trong phép trừ, phép chia hay đặt ngoặc sai sau dấu trừ đều làm sai kết quả.', 'No! Swapping in − or ÷, or putting wrong brackets after −, changes the answer.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
