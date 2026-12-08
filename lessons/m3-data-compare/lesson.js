/* [Claude] m3-data-compare · Nhận xét về số liệu trong bảng (Toán 3, Kết nối tri thức).
 * Yêu cầu cần đạt: T3-TK-3 "Nêu được một số nhận xét đơn giản từ bảng số liệu."
 * Tham chiếu SGK: CẦN KIỂM SGK (Chủ đề 15 · Thống kê, xác suất, Bài 73 "Thu thập, phân loại, ghi chép số liệu. Bảng số liệu",
 *   Toán 3 KNTT tập hai): chưa đối chiếu tên bài cụ thể về nhận xét bảng số liệu.
 * Nội dung nháp do Gemini soạn ("Gemini sua tieng Viet/bai-thieu-cau-de/m3-data-compare.md", ngoài repo), Claude rà và dựng.
 * Ý tham khảo: IM K–5 lớp 3, đơn vị Data (chọn câu nhận xét đúng từ bảng), chỉ lấy ý, viết lại. Spec: docs/spec-lop3/m3-data-compare.md.
 * Hình tự vẽ bằng SVG, cỡ chữ 22 trở lên.
 */
(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var INK = '#172554', BLUE = '#1e40af', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', MUTED = '#64748b';

  function b(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, vi, en, options, whyVi, whyEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: b(vi, en), options: options, explain: b(whyVi, whyEn) };
    if (figure) x.figure = figure;
    return x;
  }
  function card(id, vi, en, backVi, backEn) { return { id: id, front: b(vi, en), back: b(backVi, backEn) }; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* Bảng 2 cột. head: [bi, bi]; rows: [[bi, số]]. o.x, o.w: chỗ và bề rộng; o.ring: { hàng: màu } khoanh ô số. Mỗi hàng cao 52. */
  var RH = 52;
  function tbl(head, rows, opt) {
    opt = opt || {};
    var x0 = opt.x || 60, w = opt.w || 280, top = opt.top || 6, split = x0 + Math.round(w * 0.55), n = rows.length + 1;
    var c1 = (x0 + split) / 2, c2 = (split + x0 + w) / 2, s = '';
    s += '<rect x="' + x0 + '" y="' + top + '" width="' + w + '" height="' + (n * RH) + '" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>';
    s += '<rect x="' + (x0 + 1) + '" y="' + (top + 1) + '" width="' + (w - 2) + '" height="' + (RH - 1) + '" rx="9" fill="#e0e7ff"/>';
    var d = 'M' + split + ' ' + top + 'V' + (top + n * RH);
    for (var i = 1; i < n; i++) d += ' M' + x0 + ' ' + (top + i * RH) + 'H' + (x0 + w);
    s += '<path d="' + d + '" stroke="' + MUTED + '" stroke-width="1.5" fill="none"/>';
    function label(cx, y, t, fill) { return T(cx, t.vi === t.en ? y + 34 : y + 25, t.vi, t.en, { size: 22, weight: 800, fill: fill || INK }); }
    s += label(c1, top, head[0], BLUE) + label(c2, top, head[1], BLUE);
    rows.forEach(function (r, k) {
      var y = top + (k + 1) * RH;
      if (opt.ring && opt.ring[k]) s += '<rect x="' + (c2 - 34) + '" y="' + (y + 6) + '" width="68" height="' + (RH - 12) + '" rx="14" fill="none" stroke="' + opt.ring[k] + '" stroke-width="4"/>';
      s += label(c1, y, r[0]) + T(c2, y + 35, String(r[1]), String(r[1]), { size: 26, weight: 800, fill: INK });
    });
    return s;
  }
  function tblFig(head, rows, altVi, altEn) {
    var h = 12 + (rows.length + 1) * RH;
    return { svg: pic(tbl(head, rows), h), alt: b(altVi, altEn) };
  }
  var TO = function (k) { return b('Tổ ' + k, 'Group ' + k); };

  /* ---------- hình ---------- */
  var BOOKS = [[b('Lan', 'Lan'), 6], [b('Minh', 'Minh'), 9], [b('Hoa', 'Hoa'), 4]];
  var BOOK_HEAD = [b('Bạn', 'Child'), b('Số sách', 'Books')];
  var figHook = tblFig([b('Tổ', 'Group'), b('Số cây', 'Trees')], [[TO(1), 12], [TO(2), 18], [TO(3), 15]],
    'Bảng số cây: Tổ 1 trồng 12 cây, Tổ 2 trồng 18 cây, Tổ 3 trồng 15 cây.', 'Trees planted: Group 1 has 12, Group 2 has 18, Group 3 has 15.');

  /* chain 1: so hết các số; 9 khoanh xanh (nhiều nhất), 4 khoanh cam (ít nhất) */
  var picMostLeast = pic(tbl(BOOK_HEAD, BOOKS, { x: 40, ring: { 1: GREEN, 2: ORANGE } }) +
    arrow(392, 110, 336, 110, GREEN) + arrow(392, 162, 336, 162, ORANGE));
  /* chain 2: hai thanh 9 ô và 4 ô; 5 ô thừa tô cam */
  var picDiff = (function () {
    var s = '', u = 28, x0 = 90, i;
    for (i = 0; i < 9; i++) s += '<rect class="unit minh" x="' + (x0 + i * u) + '" y="28" width="' + (u - 3) + '" height="34" rx="4" fill="' + (i < 4 ? '#93c5fd' : '#fdba74') + '" stroke="' + (i < 4 ? BLUE : ORANGE) + '" stroke-width="2"/>';
    for (i = 0; i < 4; i++) s += '<rect class="unit hoa" x="' + (x0 + i * u) + '" y="88" width="' + (u - 3) + '" height="34" rx="4" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="' + (x0 + 4 * u - 1.5) + '" y1="18" x2="' + (x0 + 4 * u - 1.5) + '" y2="132" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 5"/>';
    s += T(48, 53, 'Minh', 'Minh', { size: 22, weight: 800, fill: INK }) + T(48, 113, 'Hoa', 'Hoa', { size: 22, weight: 800, fill: INK });
    s += T(368, 54, '9', '9', { size: 26, weight: 800, fill: INK }) + T(224, 114, '4', '4', { size: 26, weight: 800, fill: INK });
    s += T(200, 186, '9 − 4 = 5', '9 − 4 = 5', { size: 32, weight: 800, fill: ORANGE });
    return pic(s);
  })();
  /* chain 3: bảng ba bạn, ngoặc gom lại, tổng 6 + 9 + 4 = 19 */
  var picTotal = pic(tbl(BOOK_HEAD, BOOKS, { x: 20, w: 220 }) +
    '<path d="M252,64 q12,0 12,14 V124 q0,12 10,12 q-10,0 -10,12 V196 q0,14 -12,14" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    T(334, 128, '6 + 9 + 4', '6 + 9 + 4', { size: 22, weight: 800, fill: INK }) + T(334, 166, '= 19', '= 19', { size: 30, weight: 800, fill: BLUE }));
  /* chỉ nói điều bảng cho biết: bảng có dấu tích, bong bóng lời đoán bị gạch */
  function bubbleNo(x, y) {
    return '<path d="M' + (x - 50) + ',' + (y - 34) + ' h100 q14,0 14,14 v40 q0,14 -14,14 h-62 l-18,18 l4,-18 h-24 q-14,0 -14,-14 v-40 q0,-14 14,-14 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
      T(x, y + 14, '?', '?', { size: 40, weight: 800, fill: MUTED }) +
      '<path d="M' + (x - 44) + ',' + (y - 28) + ' L' + (x + 44) + ',' + (y + 28) + ' M' + (x + 44) + ',' + (y - 28) + ' L' + (x - 44) + ',' + (y + 28) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function tickBadge(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#16a34a"/><path d="M' + (x - 9) + ',' + y + ' l7,8 l13,-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  var picOnlyTable = pic(tbl(BOOK_HEAD, BOOKS, { x: 14, w: 220 }) + tickBadge(258, 34) + bubbleNo(322, 130));

  /* sơ đồ: ý giữa + 4 ô xếp dọc, mỗi ô một hình nhỏ và nhãn */
  var figMap = (function () {
    function box(x, y, v, cls) { return '<rect class="' + (cls || '') + '" x="' + (x - 26) + '" y="' + (y - 26) + '" width="52" height="52" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' + T(x, y + 9, String(v), String(v), { size: 26, weight: 800, fill: INK }); }
    function ring(x, y, c) { return '<rect x="' + (x - 31) + '" y="' + (y - 31) + '" width="62" height="62" rx="14" fill="none" stroke="' + c + '" stroke-width="4"/>'; }
    function cell(y, title, inner, ink) {
      return '<rect x="20" y="' + y + '" width="360" height="190" rx="18" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' +
        T(200, y + 32, title.vi, title.en, { size: 22, weight: 800, fill: ink }) + inner;
    }
    var H = 96 + 4 * 204, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="50" y="14" width="300" height="66" rx="33" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 42, 'Nhận xét từ bảng', 'Table conclusions', { size: 24, weight: 800, fill: BLUE });
    var y = 96, cy;
    cy = y + 130;
    s += cell(y, b('Tìm nhiều, ít nhất', 'Find most and least'), box(130, cy, 6) + box(200, cy, 9) + box(270, cy, 4) + ring(200, cy, GREEN) + ring(270, cy, ORANGE), GREEN);
    y += 204; cy = y + 130;
    var bars = '', i;
    for (i = 0; i < 9; i++) bars += '<rect x="' + (80 + i * 20) + '" y="' + (cy - 34) + '" width="17" height="24" rx="3" fill="' + (i < 4 ? '#93c5fd' : '#fdba74') + '"/>';
    for (i = 0; i < 4; i++) bars += '<rect x="' + (80 + i * 20) + '" y="' + (cy + 4) + '" width="17" height="24" rx="3" fill="#93c5fd"/>';
    s += cell(y, b('Hơn kém thì trừ', 'Subtract to compare'), bars + T(310, cy + 16, '−', '−', { size: 56, weight: 800, fill: ORANGE }), ORANGE);
    y += 204; cy = y + 130;
    s += cell(y, b('Tất cả thì cộng', 'Add for the total'), box(66, cy, 6) + box(150, cy, 9) + box(234, cy, 4) +
      T(108, cy + 10, '+', '+', { size: 28, weight: 800, fill: BLUE }) + T(192, cy + 10, '+', '+', { size: 28, weight: 800, fill: BLUE }) +
      arrow(268, cy, 304, cy, BLUE) + T(338, cy + 10, '19', '19', { size: 30, weight: 800, fill: BLUE }), BLUE);
    y += 204; cy = y + 124;
    var mini = '<rect x="70" y="' + (cy - 46) + '" width="90" height="92" rx="8" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
      '<path d="M115 ' + (cy - 46) + 'V' + (cy + 46) + ' M70 ' + (cy - 15) + 'H160 M70 ' + (cy + 16) + 'H160" stroke="' + MUTED + '" stroke-width="1.5"/>';
    s += cell(y, b('Không đoán ngoài bảng', 'Stick to the table'), mini + tickBadge(170, cy - 46) + bubbleNo(280, cy), RED);
    return s + '</svg>';
  })();

  var figNotebooks = tblFig([b('Lớp', 'Class'), b('Số vở', 'Notebooks')], [[b('3A', '3A'), 24], [b('3B', '3B'), 31], [b('3C', '3C'), 19]],
    'Bảng quyên góp vở: lớp 3A 24 quyển, 3B 31 quyển, 3C 19 quyển.', 'Notebooks donated: 3A gave 24, 3B gave 31, 3C gave 19.');
  var figSchool = tblFig([b('Cách đi', 'Way'), b('Số bạn', 'Children')], [[b('Đi bộ', 'Walk'), 15], [b('Xe đạp', 'Bike'), 8], [b('Bố mẹ chở', 'Driven'), 12]],
    'Bảng cách đến trường: đi bộ 15 bạn, xe đạp 8 bạn, bố mẹ chở 12 bạn.', 'Ways to school: walk 15, bike 8, driven 12.');
  var figCanteen = tblFig([b('Món', 'Item'), b('Đã bán', 'Sold')], [[b('Sữa', 'Milk'), 32], [b('Bánh mì', 'Bread'), 20], [b('Nước lọc', 'Water'), 15]],
    'Bảng bán hàng căng tin: sữa 32, bánh mì 20, nước lọc 15.', 'Canteen sales: milk 32, bread 20, water 15.');

  /* câu nối bài (connect): bài trước cộng cả cột Sáng của sạp quả 4 + 2 + 3 = 9 -> bài này hỏi tổng của ba tổ */
  var picBridge = pic('<rect x="16" y="14" width="150" height="150" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect x="17" y="15" width="148" height="148" rx="9" fill="#bfdbfe" opacity=".6"/>' +
    T(91, 52, '4', '4', { size: 26, weight: 800, fill: INK }) + T(91, 98, '2', '2', { size: 26, weight: 800, fill: INK }) + T(91, 144, '3', '3', { size: 26, weight: 800, fill: INK }) +
    T(91, 204, '4 + 2 + 3 = 9', '4 + 2 + 3 = 9', { size: 22, weight: 800, fill: BLUE }) +
    arrow(178, 96, 222, 96, MUTED) +
    '<rect x="234" y="14" width="150" height="150" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
    T(309, 52, '6', '6', { size: 26, weight: 800, fill: INK }) + T(309, 98, '9', '9', { size: 26, weight: 800, fill: INK }) + T(309, 144, '4', '4', { size: 26, weight: 800, fill: INK }) +
    T(309, 204, '?', '?', { size: 30, weight: 800, fill: ORANGE }), 220);

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-data-compare',
    version: 1,
    minutes: 20,
    summary: b('Đọc bảng rồi nói một nhận xét đúng: ai nhiều nhất, ít nhất, hơn kém bao nhiêu, tất cả bao nhiêu.',
      'Read a table and say a true conclusion: who has the most, the least, how many more, how many in all.'),
    terms: [
      Object.assign(b('bảng số liệu', 'data table'), { note: b('bảng sắp xếp thông tin và các con số theo hàng và cột', 'a table arranging facts and numbers in rows and columns') }),
      Object.assign(b('nhận xét', 'conclusion'), { note: b('câu rút ra từ việc đọc và so sánh các số liệu trong bảng', 'a statement drawn from reading and comparing numbers in a table') }),
      Object.assign(b('nhiều nhất', 'most'), { note: b('mục có con số lớn nhất khi so hết các hàng', 'the item with the greatest number in the table') }),
      Object.assign(b('ít nhất', 'least'), { note: b('mục có con số bé nhất khi so hết các hàng', 'the item with the smallest number in the table') })
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: b('Nhận xét bảng số liệu lớp 3', 'Grade 3: conclusions from a data table (Vietnamese)'),
        url: search('toán lớp 3 bảng số liệu nhận xét kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: b('So sánh số liệu trong bảng (tiếng Anh)', 'Comparing data in a table'),
        url: search('grade 3 compare data in a table most least how many more') }
    ],
    steps: {
      hook: {
        scenario: b('Ba tổ trồng cây ở sân trường. Cô ghi số cây vào bảng.', 'Three groups plant trees in the schoolyard. The teacher writes the numbers in a table.'),
        figure: figHook,
        prompt: b('Nhìn bảng số cây trồng (12, 18, 15 cây). Nhận xét nào đúng?', 'Trees planted: Group 1 planted 12, Group 2 planted 18, Group 3 planted 15. Which statement is right?'),
        options: [
          { text: b('Tổ 2 trồng nhiều cây nhất', 'Group 2 planted the most trees') },
          { text: b('Tổ 1 trồng nhiều cây nhất', 'Group 1 planted the most trees') },
          { text: b('Tổ 2 có nhiều bạn học sinh nhất', 'Group 2 has the most students') },
          { text: b('Cả ba tổ trồng bằng nhau', 'All three groups planted the same') }
        ],
        answer: 0,
        reveal: b('So ba số 12, 18, 15 thì 18 lớn nhất, nên Tổ 2 trồng nhiều nhất. Bảng chỉ ghi số cây, không ghi số học sinh.\nMuốn nhận xét đúng, con so sánh các số trong bảng và chỉ nói điều bảng thật sự cho biết.',
          'Comparing 12, 18 and 15, 18 is the greatest, so Group 2 planted the most. The table only shows trees, not students.\nTo make a right conclusion, compare the numbers and only state what the table actually shows.')
      },
      explore: {
        widget: 'm3-data-compare/compare-table',
        intro: b('Bảng ghi số sách mỗi tổ đọc. Con chạm số lớn nhất, số bé nhất, rồi xếp các câu nhận xét vào hai hộp.',
          'The table shows the books each group read. Tap the greatest and the smallest numbers, then sort the statements into two boxes.'),
        tasks: [
          { id: 'max-min', auto: true, text: b('Chạm vào ô có số lớn nhất và ô có số bé nhất trong bảng.', 'Tap the largest number and the smallest number in the table.') },
          { id: 'sort', auto: true, text: b('Phân loại 3 câu nhận xét vào đúng hai hộp.', 'Sort the 3 statements into the two boxes.') },
          { id: 'new-max', auto: true, text: b('Bấm "Đổi số liệu" rồi kiểm xem hàng nhiều nhất có đổi không.', 'Tap "Change data" and check whether the top row changes.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: b('Nhận xét từ bảng', 'Conclusions from a table'), items: [
            { svg: picMostLeast, alt: b('Bảng số sách: Lan 6, Minh 9, Hoa 4. Mũi tên xanh chỉ 9, mũi tên cam chỉ 4.', 'Books read: Lan 6, Minh 9, Hoa 4. A green arrow points to 9, an orange arrow to 4.'),
              text: b('Tìm nhiều nhất, ít nhất thì so hết mọi số trong cột.', 'To find the most or least, compare every number in the column.') },
            { svg: picDiff, alt: b('Hai thanh: Minh 9 ô, Hoa 4 ô. Phần thừa 5 ô tô cam, ghi 9 − 4 = 5.', 'Two bars: Minh 9 squares, Hoa 4 squares. The extra 5 squares are orange: 9 − 4 = 5.'),
              text: b('Hỏi hơn kém bao nhiêu thì lấy số lớn trừ số bé.', 'To find how many more, subtract the smaller number from the larger.') },
            { svg: picTotal, alt: b('Bảng Lan 6, Minh 9, Hoa 4, ngoặc bên phải ghi 6 + 9 + 4 = 19.', 'Table Lan 6, Minh 9, Hoa 4 with a bracket: 6 + 9 + 4 = 19.'),
              text: b('Muốn tìm tất cả, con cộng các số trong bảng lại.', 'To find the total, add all the numbers in the table together.') }
          ] },
          { type: 'check', question: q('c-books-total', 'compute', 'Bảng sách đọc: Lan 6 quyển, Minh 9 quyển, Hoa 4 quyển. Cả ba bạn đọc bao nhiêu quyển?',
            'Books read: Lan 6, Minh 9, Hoa 4. How many books did all three read?', [
              o('15 quyển', '15 books', '6 + 9 = 15 mới là hai bạn. Con cộng thêm 4 quyển của Hoa được 19.', "6 + 9 = 15 is only two friends. Add Hoa's 4 books to get 19."),
              o('19 quyển', '19 books', 'Đúng rồi. 6 + 9 + 4 = 19.', 'Right. 6 + 9 + 4 = 19.', true),
              o('5 quyển', '5 books', '9 − 4 = 5 là phần hơn kém. Hỏi cả ba bạn thì con cộng lại.', '9 − 4 = 5 is the difference. Add all three to find the total.')
            ], 'Tổng số sách cả ba bạn đọc là 6 + 9 + 4 = 19 quyển.', 'The total number of books is 6 + 9 + 4 = 19.') },
          { type: 'callout', kind: 'myth', text: b('**“Minh đọc 9 quyển nên chắc chắn Minh thích truyện tranh nhất.”** Bảng không ghi tên sách, nên không suy ra được Minh đọc truyện gì.',
            '**“Minh read 9 books, so Minh must love comic books most.”** The table does not list book types, so we cannot know what Minh read.') },
          { type: 'check', question: q('c-books-kind', 'explain', 'Bảng ghi Lan 6, Minh 9, Hoa 4 quyển. Có suy ra "Minh đọc truyện tranh" không?',
            'From the book table (Lan 6, Minh 9, Hoa 4), can we conclude "Minh only reads comics"?', [
              o('Có, vì Minh đọc nhiều nhất', 'Yes, because Minh read the most', 'Đọc nhiều sách không cho biết đó là truyện tranh hay sách khoa học.', 'Reading many books does not tell us whether they are comics or science books.'),
              o('Không, bảng không ghi loại sách', 'No, the table omits book types', 'Đúng rồi. Bảng chỉ ghi số quyển.', 'Right. The table only shows how many.', true),
              o('Có, vì ai cũng thích truyện tranh', 'Yes, because everyone likes comics', 'Nhận xét thống kê chỉ dựa vào thông tin có mặt trong bảng.', 'Conclusions must come from the table, not personal guesses.')
            ], 'Bảng chỉ cho biết số quyển sách mỗi bạn đọc, không cho biết thể loại sách.', 'The table only shows how many books each child read, not the kind of books.') }
        ]
      },
      summary: {
        figure: { svg: figMap,
          alt: b('Sơ đồ "Nhận xét từ bảng", 4 ô: tìm nhiều nhất, ít nhất (khoanh 9 và 4); hơn kém thì trừ (thanh 9 và 4); tất cả thì cộng (6 + 9 + 4 = 19); không đoán ngoài bảng (lời đoán bị gạch).',
            'Map "Table conclusions", 4 boxes: find the most and least (9 and 4 circled); subtract to compare (bars of 9 and 4); add for the total (6 + 9 + 4 = 19); stick to the table (a guess crossed out).'),
          caption: b('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picMostLeast, alt: b('Khoanh số lớn nhất 9 và số bé nhất 4.', 'The greatest 9 and the smallest 4 are circled.'), text: b('So hết mọi số trong bảng.', 'Compare every number in the table.') },
          { svg: picDiff, alt: b('Phép trừ 9 − 4 = 5.', 'Subtraction 9 − 4 = 5.'), text: b('Hơn kém lấy lớn trừ bé.', 'Subtract to find how many more.') },
          { svg: picTotal, alt: b('Phép cộng 6 + 9 + 4 = 19.', 'Addition 6 + 9 + 4 = 19.'), text: b('Tổng cộng thì cộng hết lại.', 'Add all rows for the total.') },
          { svg: picOnlyTable, alt: b('Bảng số liệu có dấu tích xanh, lời đoán ngoài bảng bị gạch đỏ.', 'A data table with a green tick; a guess outside the table is crossed out.'), text: b('Chỉ nói điều bảng cho biết.', 'Only state what the table shows.') }
        ],
        links: [
          { lesson: 'm3-data-tables', note: b('Bài trước dạy đọc đúng ô trong bảng. Bài này dùng các số đó để nhận xét.', 'The earlier lesson reads the right cell. This one uses those numbers to make conclusions.') }
        ]
      },
      practice: {
        questions: [
          q('p-notebooks', 'compute', 'Quyên góp vở: Lớp 3A 24 quyển, 3B 31 quyển, 3C 19 quyển. Lớp 3B góp hơn 3C mấy quyển?',
            'Notebooks donated: 3A gave 24, 3B gave 31, 3C gave 19. How many more did 3B give than 3C?', [
              o('50 quyển', '50 notebooks', '31 + 19 = 50 là tổng hai lớp. Hỏi nhiều hơn bao nhiêu thì con trừ.', '31 + 19 = 50 is the sum. Subtract to find how many more.'),
              o('12 quyển', '12 notebooks', 'Đúng rồi. 31 − 19 = 12.', 'Right. 31 − 19 = 12.', true),
              o('7 quyển', '7 notebooks', '31 − 24 = 7 là phần 3B hơn 3A. Đề hỏi 3B hơn 3C.', '31 − 24 = 7 compares 3B with 3A, not 3C.'),
              o('22 quyển', '22 notebooks', '1 không trừ được 9, lấy 11 − 9 = 2, nhớ 1 sang hàng chục thành 3 − 2 = 1.', 'Remember to borrow: 31 − 19 = 12, not 22.')
            ], 'Lớp 3B góp nhiều hơn lớp 3C là 31 − 19 = 12 quyển vở.', 'Class 3B donated 31 − 19 = 12 more notebooks than 3C.', figNotebooks),
          q('p-flowers', 'find-error', 'Tổ 1 được 14 hoa, Tổ 2 được 10, Tổ 3 được 16. Nam bảo Tổ 1 nhất. Sai đâu?',
            'Merit flowers: Group 1 has 14, Group 2 has 10, Group 3 has 16. Nam says Group 1 leads. What is wrong?', [
              o('Tổ 2 mới nhiều nhất', 'Group 2 has the most', 'Tổ 2 chỉ có 10 bông hoa, ít nhất trong ba tổ.', 'Group 2 has only 10, which is the fewest.'),
              o('Tổ 3 có 16 mới nhiều nhất', 'Group 3 has 16, the most', 'Đúng rồi. 16 lớn nhất.', 'Right. 16 is the greatest.', true),
              o('Nam nói đúng vì Tổ 1 ở trên', 'Nam is right since Group 1 is top', 'Thứ tự hàng không quyết định nhiều ít. Phải so các số 14, 10 và 16.', 'Row position does not decide the highest value. Compare 14, 10 and 16.'),
              o('Ba tổ có số hoa bằng nhau', 'All three groups are equal', '14, 10 và 16 là ba số khác nhau.', '14, 10 and 16 are different numbers.')
            ], 'So cả ba số thấy 16 > 14 > 10, nên Tổ 3 mới nhiều nhất.', 'Comparing all three gives 16 > 14 > 10, so Group 3 has the most.'),
          q('p-trees-more', 'what-if', 'Ba tổ trồng 12, 18 và 15 cây. Nếu Tổ 3 thêm 5 cây, tổ nào trồng nhiều nhất?',
            'Trees: Group 1 has 12, Group 2 has 18, Group 3 has 15. If Group 3 plants 5 more, which has the most?', [
              o('Vẫn là Tổ 2', 'Still Group 2', "Tổ 3 thêm 5 cây thành 15 + 5 = 20 cây, đã vượt qua 18 cây của Tổ 2.", "Group 3 reaches 15 + 5 = 20 trees, passing Group 2's 18."),
              o('Tổ 1', 'Group 1', 'Tổ 1 chỉ có 12 cây, vẫn ít nhất trong ba tổ.', 'Group 1 still has only 12 trees, the fewest.'),
              o('Tổ 3 với 20 cây', 'Group 3 with 20 trees', 'Đúng rồi. 20 lớn hơn 18 và 12.', 'Right. 20 is more than 18 and 12.', true),
              o('Tổ 2 và Tổ 3 bằng nhau', 'Groups 2 and 3 tie', '15 + 5 = 20, lớn hơn 18 là 2 cây chứ không bằng nhau.', '15 + 5 = 20, which is 2 more than 18, not a tie.')
            ], 'Sau khi thêm, Tổ 3 có 15 + 5 = 20 cây, lớn hơn 18 và 12 nên đứng đầu.', 'Group 3 now has 15 + 5 = 20 trees, beating 18 and 12.'),
          q('p-school-way', 'explain', 'Cách đến trường: Đi bộ 15 bạn, Xe đạp 8 bạn, Bố mẹ chở 12 bạn. Nhận xét nào đúng?',
            'Ways to school: Walk 15, Bike 8, Driven 12. Which conclusion is right?', [
              o('Đi xe đạp đông nhất', 'Biking is the most common', 'Đi xe đạp chỉ có 8 bạn, là nhóm ít nhất.', 'Only 8 students bike, which is the smallest group.'),
              o('Nhà các bạn đi bộ rất xa', 'Walkers live very far away', 'Bảng không ghi khoảng cách từ nhà đến trường.', 'The table gives no information about distance from school.'),
              o('Đi bộ hơn xe đạp 7 bạn', '7 more walk than bike', 'Đúng rồi. 15 − 8 = 7.', 'Right. 15 − 8 = 7.', true),
              o('Lớp có tất cả 27 bạn', 'The class has 27 students', '15 + 12 = 27 thiếu 8 bạn đi xe đạp. Tổng là 35 bạn.', '15 + 12 = 27 leaves out the 8 bikers. The total is 35.')
            ], 'Số bạn đi bộ nhiều hơn số bạn đi xe đạp là 15 − 8 = 7 bạn.', 'Walkers outnumber bikers by 15 − 8 = 7 students.', figSchool),
          q('p-icecream', 'explain', 'Quầy bán thứ Bảy 40 que kem, Chủ nhật 55 que. Bảng có cho biết thời tiết không?',
            "An ice-cream stall sold 40 cones on Saturday and 55 on Sunday. Does the table tell us Saturday's weather?", [
              o('Có, chắc chắn thứ Bảy mưa', 'Yes, Saturday was rainy', 'Bán ít hơn có thể do nhiều lí do. Bảng không ghi thời tiết.', 'Lower sales can have many reasons. The table does not record weather.'),
              o('Không, bảng chỉ ghi số que kem', 'No, it only lists cones sold', 'Đúng rồi. Bảng không có thời tiết.', 'Right. The table has no weather.', true),
              o('Có, cả hai ngày đều nắng', 'Yes, both days were sunny', 'Số liệu bán hàng không khẳng định được thời tiết hôm đó.', 'Sales numbers alone cannot tell us the weather.')
            ], 'Bảng chỉ ghi số que kem bán ra, không ghi thời tiết nên không suy ra được.', 'The table only shows cones sold, so we cannot know the weather.'),
          q('p-connect', 'connect', 'Bài trước con cộng cả cột để ra tổng. Hỏi cả ba tổ đọc bao nhiêu sách, con làm gì?',
            'Last lesson you added a whole column for a total. To find how many books all three groups read, what do you do?', [
              o('Lấy số lớn nhất trong bảng', 'Take the greatest number', 'Số lớn nhất chỉ là một tổ. Hỏi cả ba tổ thì phải gộp hết.', 'The greatest number is just one group. For all three, put them all together.'),
              o('Cộng tất cả các số trong cột', 'Add all the numbers in the column', 'Đúng rồi. Giống bài trước: hỏi tất cả thì cộng cả cột.', 'Right. Like last lesson: for "in all", add the whole column.', true),
              o('Lấy số lớn trừ số bé', 'Subtract the smallest from the greatest', 'Phép trừ cho biết hơn kém, không cho biết tất cả.', 'Subtraction tells how many more, not how many in all.')
            ], 'Hỏi "tất cả" thì cộng mọi số trong cột, như 4 + 2 + 3 = 9 ở sạp quả của bài trước.', 'For "in all", add every number in the column, like 4 + 2 + 3 = 9 at the fruit stall last lesson.',
            { svg: picBridge, alt: b('Bên trái: cột Sáng của sạp quả 4, 2, 3, cộng được 9. Mũi tên sang bên phải: cột số sách 6, 9, 4 và dấu hỏi.', 'Left: the Morning column of the fruit stall 4, 2, 3 adds to 9. Arrow to the right: a column of books 6, 9, 4 and a question mark.') }),
          q('p-oranges', 'compute', 'Sáng hái 25 quả cam, chiều hái 18 quả cam. Cả ngày vườn hái bao nhiêu quả?',
            'Grandma picks 25 oranges in the morning and 18 in the afternoon. How many in all?', [
              o('7 quả', '7 oranges', '25 − 18 = 7 là buổi sáng hơn buổi chiều. Hỏi cả ngày thì cộng lại.', "25 − 18 = 7 is the difference. Add to find the whole day's total."),
              o('33 quả', '33 oranges', '5 + 8 = 13, viết 3 nhớ 1 sang hàng chục: 2 + 1 + 1 = 4, ra 43.', 'Remember to carry 1 from 5 + 8 = 13 to get 43.'),
              o('43 quả', '43 oranges', 'Đúng rồi. 25 + 18 = 43.', 'Right. 25 + 18 = 43.', true),
              o('53 quả', '53 oranges', '25 + 18 = 43, không phải 53.', '25 + 18 = 43, not 53.')
            ], 'Cả ngày bà hái được 25 + 18 = 43 quả cam.', 'In all, she picked 25 + 18 = 43 oranges.')
        ]
      },
      apply: {
        intro: b('Bảng số liệu giúp mình chọn việc nên làm. Con đọc bảng rồi nhận xét.', 'Tables help us decide what to do. Read the table, then make a conclusion.'),
        questions: [
          q('a-canteen', 'real-world', 'Tuần qua bán 32 sữa, 20 bánh mì, 15 nước lọc. Tuần sau nên nhập món nào nhiều nhất?',
            'Weekly canteen sales: Milk 32, Bread 20, Water 15. Which item should be stocked most next week?', [
              o('Sữa, vì bán chạy nhất', 'Milk, since it sold the most', 'Đúng rồi. 32 là số lớn nhất.', 'Right. 32 is the greatest.', true),
              o('Nước lọc, vì bán ít nhất', 'Water, since it sold least', 'Nước lọc chỉ bán 15 chai, ít nhất nên không cần nhập nhiều nhất.', 'Water sold only 15 bottles, the least, so it should not be stocked most.'),
              o('Bánh mì, vì ở hàng giữa', 'Bread, since it is in the middle', 'Bánh mì bán 20 cái, ít hơn sữa (32 hộp).', "Bread sold 20, fewer than milk's 32.")
            ], 'Sữa bán được 32 hộp, nhiều nhất bảng, nên tuần sau nên nhập sữa nhiều nhất.', 'Milk had the highest sales (32), so it makes sense to stock milk most.', figCanteen),
          q('a-reading', 'real-world', 'An đọc sách 3 ngày: 20, 15 và 25 phút. Thứ Tư hơn Thứ Ba mấy phút?',
            "An's reading minutes: Monday 20, Tuesday 15, Wednesday 25. How many more minutes on Wednesday than Tuesday?", [
              o('5 phút', '5 minutes', '25 − 20 = 5 là hơn Thứ Hai. Đề hỏi hơn Thứ Ba (15 phút).', '25 − 20 = 5 compares Wednesday with Monday, not Tuesday.'),
              o('10 phút', '10 minutes', 'Đúng rồi. 25 − 15 = 10.', 'Right. 25 − 15 = 10.', true),
              o('40 phút', '40 minutes', '25 + 15 = 40 là tổng hai ngày. Tìm phần hơn thì trừ 25 − 15.', '25 + 15 = 40 is the sum. Subtract 25 − 15 to compare.'),
              o('60 phút', '60 minutes', '60 phút là tổng cả ba ngày, không phải phần hơn giữa hai ngày.', '60 minutes is the total for all three days.')
            ], 'Thứ Tư An đọc nhiều hơn Thứ Ba là 25 − 15 = 10 phút.', 'On Wednesday An read 25 − 15 = 10 minutes more than on Tuesday.'),
          q('a-sport', 'real-world', 'Lớp 3A chọn môn thể thao: Bóng đá 14, Cầu lông 9, Bơi 11. Câu nhận xét nào sai?',
            'Class 3A sport poll: Football 14, Badminton 9, Swimming 11. Which statement is false?', [
              o('Bóng đá nhiều người chọn nhất', 'Football has the most votes', 'Bóng đá có 14 phiếu, đúng là nhiều nhất bảng.', 'Football has 14 votes, which truly is the most.'),
              o('Bóng đá hơn Cầu lông 5 bạn', '5 more chose football than badminton', '14 − 9 = 5 nên nhận xét này đúng.', '14 − 9 = 5, so this statement is true.'),
              o('Bơi ít người chọn nhất', 'Swimming has the fewest votes', 'Đúng rồi, câu này sai. Cầu lông mới ít nhất.', 'Right, this one is false. Badminton has the fewest.', true),
              o('Cả ba môn có 34 phiếu', 'All three sports have 34 votes', '14 + 9 + 11 = 34 nên câu này đúng.', '14 + 9 + 11 = 34, so this statement is true.')
            ], 'Cầu lông có 9 phiếu mới ít nhất (9 < 11 < 14), nên nói Bơi ít nhất là sai.', 'Badminton has the fewest votes (9 < 11 < 14), so saying swimming has the fewest is false.')
        ],
        mission: b('Con hỏi 5 người trong nhà thích quả gì nhất rồi ghi vào bảng. Con nói một nhận xét đúng từ bảng.',
          'Ask 5 people at home which fruit they like best and write it in a table. Say one true conclusion from it.')
      },
      review: {
        cards: [
          card('r-most', 'Muốn tìm mục nhiều nhất trong bảng, con làm thế nào?', 'How do you find the largest item in a table?', 'Đọc và so sánh tất cả các số trong cột, chọn số lớn nhất.', 'Read and compare every number in the column and pick the greatest.'),
          card('r-more', 'Hỏi "nhiều hơn bao nhiêu" thì dùng phép tính gì?', 'Which operation answers "how many more"?', 'Dùng phép trừ, lấy số lớn trừ số bé.', 'Subtraction: subtract the smaller number from the larger.'),
          card('r-all', 'Hỏi "tất cả bao nhiêu" thì dùng phép tính gì?', 'Which operation answers "how many in all"?', 'Dùng phép cộng, cộng tất cả các số cần gộp lại.', 'Addition: add all the numbers together.'),
          card('r-top', 'Hàng đứng đầu bảng có chắc là nhiều nhất không?', 'Is the top row always the largest?', 'Không chắc. Luôn phải so sánh giá trị các số.', 'Not necessarily. Always compare the actual numbers.'),
          card('r-guess', 'Có được đoán thêm điều không ghi trong bảng không?', 'Can you guess facts not written in the table?', 'Không. Nhận xét chỉ dựa đúng vào số liệu có trong bảng.', 'No. Conclusions must rely only on data shown in the table.'),
          card('r-change', 'Khi một số trong bảng tăng lên, con cần làm gì?', 'When one number in a table increases, what should you do?', 'So sánh lại cả bảng vì thứ tự nhiều nhất có thể thay đổi.', 'Compare the whole table again because the top item may change.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
