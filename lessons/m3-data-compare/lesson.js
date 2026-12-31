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
  var BOOKS_EX = [[b('An', 'An'), 5], [b('Bình', 'Binh'), 8], [b('Chi', 'Chi'), 4]];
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
  /* chain 3: bảng ví dụ khác (An 5, Bình 8, Chi 4), ngoặc gom lại, tổng 5 + 8 + 4 = 17 */
  var picTotal = pic(tbl(BOOK_HEAD, BOOKS_EX, { x: 20, w: 220 }) +
    '<path d="M252,64 q12,0 12,14 V124 q0,12 10,12 q-10,0 -10,12 V196 q0,14 -12,14" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    T(334, 128, '5 + 8 + 4', '5 + 8 + 4', { size: 22, weight: 800, fill: INK }) + T(334, 166, '= 17', '= 17', { size: 30, weight: 800, fill: BLUE }));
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
    s += cell(y, b('Tất cả thì cộng', 'Add for the total'), box(66, cy, 5) + box(150, cy, 8) + box(234, cy, 4) +
      T(108, cy + 10, '+', '+', { size: 28, weight: 800, fill: BLUE }) + T(192, cy + 10, '+', '+', { size: 28, weight: 800, fill: BLUE }) +
      arrow(268, cy, 304, cy, BLUE) + T(338, cy + 10, '17', '17', { size: 30, weight: 800, fill: BLUE }), BLUE);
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
    T(309, 52, '12', '12', { size: 26, weight: 800, fill: INK }) + T(309, 98, '18', '18', { size: 26, weight: 800, fill: INK }) + T(309, 144, '15', '15', { size: 26, weight: 800, fill: INK }) +
    T(309, 204, '?', '?', { size: 30, weight: 800, fill: ORANGE }), 220);

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-data-compare',
    version: 3,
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
      { kind: 'video', lang: 'vi', source: 'Ngày Xưa', verified: '2026-12-16',
        title: { vi: 'Tự khảo sát, lập bảng số liệu rồi nêu nhận xét', en: 'Doing a survey, making a table and commenting on it' },
        url: 'https://www.youtube.com/watch?v=jlE1j0D_zQc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc bảng số liệu: nhiều nhất, ít nhất, hơn kém bao nhiêu', en: 'Reading a table: most, least, how many more' },
        url: 'https://www.youtube.com/watch?v=Ny-DhUw1wnA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Chữa bài so sánh và tính tổng từ bảng số liệu', en: 'Comparing and adding from a data table, worked exercises' },
        url: 'https://www.youtube.com/watch?v=hSmz_aLJUSk' },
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
            { svg: picTotal, alt: b('Bảng An 5, Bình 8, Chi 4, ngoặc bên phải ghi 5 + 8 + 4 = 17.', 'Table An 5, Binh 8, Chi 4 with a bracket: 5 + 8 + 4 = 17.'),
              text: b('Muốn tìm tất cả, con cộng các số trong bảng lại.', 'To find the total, add all the numbers in the table together.') }
          ] },
          { type: 'check', question: q('c-books-total', 'compute', 'Bảng sách đọc: Lan 6 quyển, Minh 9 quyển, Hoa 4 quyển. Cả ba bạn đọc bao nhiêu quyển?',
            'Books read: Lan 6, Minh 9, Hoa 4. How many books did all three read?', [
              o('15 quyển', '15 books', '6 + 9 = 15 mới là hai bạn. Con cộng thêm 4 quyển của Hoa nữa nhé.', "6 + 9 = 15 is only two children. Add Hoa's 4 books as well."),
              o('19 quyển', '19 books', 'Đúng rồi. 6 + 9 + 4 = 19.', 'Right. 6 + 9 + 4 = 19.', true),
              o('5 quyển', '5 books', '9 − 4 = 5 là phần hơn kém. Hỏi cả ba bạn thì con cộng lại.', '9 − 4 = 5 is the difference. Add all three to find the total.')
            ], 'Tổng số sách cả ba bạn đọc là 6 + 9 + 4 = 19 quyển.', 'The total number of books is 6 + 9 + 4 = 19.') },
          { type: 'callout', kind: 'myth', text: b('**“Minh đọc 9 quyển nên chắc chắn Minh thích truyện tranh nhất.”** Bảng không ghi tên sách, nên không suy ra được Minh đọc truyện gì.',
            '**“Minh read 9 books, so Minh must love comic books most.”** The table does not list book types, so we cannot know what Minh read.') },
          { type: 'check', question: q('c-books-kind', 'explain', 'Bảng ghi Lan 6, Minh 9, Hoa 4 quyển. Có suy ra "Minh đọc truyện tranh" không?',
            'From the book table (Lan 6, Minh 9, Hoa 4), can we conclude "Minh reads comics"?', [
              o('Có, vì Minh đọc nhiều nhất', 'Yes, because Minh read the most', 'Đọc nhiều sách không cho biết đó là truyện tranh hay sách khoa học.', 'Reading many books does not tell us whether they are comics or science books.'),
              o('Không, bảng không ghi loại sách', 'No, the table omits book types', 'Đúng rồi. Bảng chỉ ghi số quyển.', 'Right. The table only shows how many.', true),
              o('Có, vì ai cũng thích truyện tranh', 'Yes, because everyone likes comics', 'Nhận xét thống kê chỉ dựa vào thông tin có mặt trong bảng.', 'Conclusions must come from the table, not personal guesses.')
            ], 'Bảng chỉ cho biết số quyển sách mỗi bạn đọc, không cho biết thể loại sách.', 'The table only shows how many books each child read, not the kind of books.') }
        ]
      },
      summary: {
        figure: { svg: figMap,
          alt: b('Sơ đồ "Nhận xét từ bảng", 4 ô: tìm nhiều nhất, ít nhất (khoanh 9 và 4); hơn kém thì trừ (thanh 9 và 4); tất cả thì cộng (5 + 8 + 4 = 17); không đoán ngoài bảng (lời đoán bị gạch).',
            'Map "Table conclusions", 4 boxes: find the most and least (9 and 4 circled); subtract to compare (bars of 9 and 4); add for the total (5 + 8 + 4 = 17); stick to the table (a guess crossed out).'),
          caption: b('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picMostLeast, alt: b('Khoanh số lớn nhất 9 và số bé nhất 4.', 'The greatest 9 and the smallest 4 are circled.'), text: b('So hết mọi số trong bảng.', 'Compare every number in the table.') },
          { svg: picDiff, alt: b('Phép trừ 9 − 4 = 5.', 'Subtraction 9 − 4 = 5.'), text: b('Hơn kém lấy lớn trừ bé.', 'Subtract to find how many more.') },
          { svg: picTotal, alt: b('Phép cộng 5 + 8 + 4 = 17.', 'Addition 5 + 8 + 4 = 17.'), text: b('Tổng cộng thì cộng hết lại.', 'Add all rows for the total.') },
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
              o('22 quyển', '22 notebooks', '1 không trừ được 9 nên phải mượn 1 chục. Con đặt tính trừ lại 31 − 19 nhé.', '1 is less than 9, so borrow 1 ten. Work out 31 − 19 again.')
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
              o('Vẫn là Tổ 2', 'Still Group 2', "Con cộng thêm 5 cây cho Tổ 3 trước, rồi so lại với 18 cây của Tổ 2 nhé.", "Add 5 trees to Group 3 first, then compare again with Group 2's 18 trees."),
              o('Tổ 1', 'Group 1', 'Tổ 1 chỉ có 12 cây, vẫn ít nhất trong ba tổ.', 'Group 1 still has only 12 trees, the fewest.'),
              o('Tổ 3 với 20 cây', 'Group 3 with 20 trees', 'Đúng rồi. 20 lớn hơn 18 và 12.', 'Right. 20 is more than 18 and 12.', true),
              o('Tổ 2 và Tổ 3 bằng nhau', 'Groups 2 and 3 tie', 'Con tính lại 15 + 5 rồi so với 18 cây của Tổ 2 xem có bằng nhau không.', 'Work out 15 + 5 again and compare with Group 2\'s 18 trees.')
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
          q('p-connect', 'connect', 'Bài trước con cộng cả cột để ra tổng. Hỏi cả ba tổ trồng bao nhiêu cây, con làm gì?',
            'Last lesson you added a whole column for a total. To find how many trees all three groups planted, what do you do?', [
              o('Lấy số lớn nhất trong bảng', 'Take the greatest number', 'Số lớn nhất chỉ là một tổ. Hỏi cả ba tổ thì phải gộp hết.', 'The greatest number is just one group. For all three, put them all together.'),
              o('Cộng tất cả các số trong cột', 'Add all the numbers in the column', 'Đúng rồi. Giống bài trước: hỏi tất cả thì cộng cả cột.', 'Right. Like last lesson: for "in all", add the whole column.', true),
              o('Lấy số lớn trừ số bé', 'Subtract the smallest from the greatest', 'Phép trừ cho biết hơn kém, không cho biết tất cả.', 'Subtraction tells how many more, not how many in all.')
            ], 'Hỏi "tất cả" thì cộng mọi số trong cột, như 4 + 2 + 3 = 9 ở sạp quả của bài trước.', 'For "in all", add every number in the column, like 4 + 2 + 3 = 9 at the fruit stall last lesson.',
            { svg: picBridge, alt: b('Bên trái: cột Sáng của sạp quả 4, 2, 3, cộng được 9. Mũi tên sang bên phải: cột số cây của ba tổ 12, 18, 15 và dấu hỏi.', 'Left: the Morning column of the fruit stall 4, 2, 3 adds to 9. Arrow to the right: the tree column of the three groups 12, 18, 15 and a question mark.') }),
          q('p-oranges', 'compute', 'Sáng bà hái 25 quả cam, chiều hái 18 quả. Cả ngày bà hái bao nhiêu quả?',
            'Grandma picks 25 oranges in the morning and 18 in the afternoon. How many in all?', [
              o('7 quả', '7 oranges', '25 − 18 = 7 là buổi sáng hơn buổi chiều. Hỏi cả ngày thì cộng lại.', "25 − 18 = 7 is the difference. Add to find the whole day's total."),
              o('33 quả', '33 oranges', '5 + 8 = 13, viết 3 nhớ 1 sang hàng chục. Con cộng lại hàng chục nhé.', '5 + 8 = 13, write 3 and carry 1 to the tens. Add the tens again.'),
              o('43 quả', '43 oranges', 'Đúng rồi. 25 + 18 = 43.', 'Right. 25 + 18 = 43.', true),
              o('53 quả', '53 oranges', 'Con nhớ nhầm 2 ở hàng chục. Tính lại nhé.', 'You carried 2 instead of 1 in the tens. Try again.')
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
              o('Bánh mì, vì ở hàng giữa', 'Bread, since it is in the middle', 'Bánh mì bán 20 cái, chưa phải số lớn nhất bảng.', "Bread sold 20, which is not the largest number in the table.")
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
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-data-compare", {
 "figures": {
  "p-flowers": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"16\" y=\"34\" width=\"194\" height=\"152\" rx=\"12\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"16\" y1=\"84\" x2=\"210\" y2=\"84\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"16\" y1=\"136\" x2=\"210\" y2=\"136\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 1</text><text class=\"en en-swap\" x=\"68\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 1</text></g><text x=\"164\" y=\"66\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">14</text><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 2</text><text class=\"en en-swap\" x=\"68\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 2</text></g><text x=\"164\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">10</text><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 3</text><text class=\"en en-swap\" x=\"68\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 3</text></g><text x=\"164\" y=\"168\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">16</text><rect x=\"224\" y=\"56\" width=\"160\" height=\"86\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Tổ 1 nhất?</text><text class=\"en\" x=\"304\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Team 1 top?</text></g><circle cx=\"372\" cy=\"46\" r=\"18\" fill=\"#ea580c\"/><text x=\"372\" y=\"53\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng số hoa 3 tổ: 14, 10, 16 và câu hỏi của Nam",
    "en": "Table of flowers for 3 teams: 14, 10, 16 with Nam question"
   }
  },
  "p-trees-more": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"22\" y=\"34\" width=\"210\" height=\"152\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"22\" y1=\"84\" x2=\"232\" y2=\"84\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"22\" y1=\"136\" x2=\"232\" y2=\"136\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 1</text><text class=\"en en-swap\" x=\"76\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 1</text></g><text x=\"182\" y=\"66\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">12</text><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 2</text><text class=\"en en-swap\" x=\"76\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 2</text></g><text x=\"182\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">18</text><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 3</text><text class=\"en en-swap\" x=\"76\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 3</text></g><text x=\"182\" y=\"168\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">15</text><line x1=\"304\" y1=\"162\" x2=\"246\" y2=\"162\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"238,162 246,158.4 246,165.6\" fill=\"#ea580c\"/><text x=\"336\" y=\"168\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">+ 5</text><circle cx=\"324\" cy=\"74\" r=\"24\" fill=\"#ea580c\"/><text x=\"324\" y=\"83\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng số cây 3 tổ: 12, 18, 15 và mũi tên + 5 cây vào Tổ 3",
    "en": "Table of trees 12, 18, 15 with + 5 arrow to Team 3"
   }
  },
  "a-reading": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"24\" y=\"32\" width=\"244\" height=\"156\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"24\" y1=\"84\" x2=\"268\" y2=\"84\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"24\" y1=\"136\" x2=\"268\" y2=\"136\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thứ 2</text><text class=\"en en-swap\" x=\"96\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Monday</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"212\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">20 phút</text><text class=\"en en-swap\" x=\"212\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">20 min</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thứ 3</text><text class=\"en en-swap\" x=\"96\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tuesday</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"212\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">15 phút</text><text class=\"en en-swap\" x=\"212\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">15 min</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thứ 4</text><text class=\"en en-swap\" x=\"96\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Wednesday</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"212\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">25 phút</text><text class=\"en en-swap\" x=\"212\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">25 min</text></g><line x1=\"288\" y1=\"121\" x2=\"288\" y2=\"157\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"288,114 284.9,121 291.2,121\" fill=\"#ea580c\"/><polygon points=\"288,164 284.9,157 291.2,157\" fill=\"#ea580c\"/><circle cx=\"344\" cy=\"138\" r=\"24\" fill=\"#ea580c\"/><text x=\"344\" y=\"147\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng thời gian đọc sách của An 3 ngày: 20, 15, 25 phút",
    "en": "An reading time table: 20, 15, 25 minutes"
   }
  }
 },
 "prompts": {
  "p-flowers": "Nhìn bảng số hoa. Nam bảo Tổ 1 nhiều nhất. Nam sai ở đâu?"
 },
 "optionPics": {
  "p-trees-more": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"44\" r=\"20\" fill=\"#16a34a\"/><rect x=\"95\" y=\"60\" width=\"10\" height=\"16\" fill=\"#92400e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổ 2 (18)</text><text class=\"en\" x=\"100\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Team 2 (18)</text></g></svg>",
    "alt": {
     "vi": "Thẻ Tổ 2 có 18 cây",
     "en": "Card for Team 2 with 18 trees"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"44\" r=\"20\" fill=\"#16a34a\"/><rect x=\"95\" y=\"60\" width=\"10\" height=\"16\" fill=\"#92400e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổ 1 (12)</text><text class=\"en\" x=\"100\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Team 1 (12)</text></g></svg>",
    "alt": {
     "vi": "Thẻ Tổ 1 có 12 cây",
     "en": "Card for Team 1 with 12 trees"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"44\" r=\"20\" fill=\"#16a34a\"/><rect x=\"95\" y=\"60\" width=\"10\" height=\"16\" fill=\"#92400e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổ 3 (20)</text><text class=\"en\" x=\"100\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Team 3 (20)</text></g></svg>",
    "alt": {
     "vi": "Thẻ Tổ 3 có 20 cây",
     "en": "Card for Team 3 with 20 trees"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"42\" width=\"72\" height=\"56\" rx=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"50\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổ 2</text><text class=\"en en-swap\" x=\"50\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Team 2</text></g><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">=</text><rect x=\"114\" y=\"42\" width=\"72\" height=\"56\" rx=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"150\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổ 3</text><text class=\"en en-swap\" x=\"150\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Team 3</text></g></svg>",
    "alt": {
     "vi": "Thẻ Tổ 2 bằng Tổ 3",
     "en": "Card showing Team 2 equals Team 3"
    }
   }
  ]
 },
 "cards": {
  "r-most": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"30\" y=\"34\" width=\"150\" height=\"152\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><rect x=\"34\" y=\"84\" width=\"142\" height=\"50\" fill=\"#ffffff\"/><text x=\"105\" y=\"68\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">12</text><text x=\"105\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">18</text><text x=\"105\" y=\"168\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">15</text><line x1=\"188\" y1=\"110\" x2=\"236\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"244,110 236,113.6 236,106.4\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"314\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lớn nhất</text><text class=\"en\" x=\"314\" y=\"123\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Largest</text></g></svg>",
   "alt": {
    "vi": "Bảng 3 số 12, 18, 15 với kính lúp chọn số lớn nhất 18",
    "en": "Table 12, 18, 15 with magnifier picking largest 18"
   }
  },
  "r-more": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"34\" y=\"48\" width=\"250\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"159\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">25</text><rect x=\"34\" y=\"104\" width=\"150\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"109\" y=\"130\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">15</text><line x1=\"195\" y1=\"122\" x2=\"277\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"188,122 195,125.2 195,118.9\" fill=\"#ea580c\"/><polygon points=\"284,122 277,125.2 277,118.9\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lớn − Bé</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Big - Small</text></g></svg>",
   "alt": {
    "vi": "Hai thanh ngang 25 và 15 minh hoạ phép trừ tìm hiệu",
    "en": "Two horizontal bars 25 and 15 showing difference"
   }
  },
  "r-all": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"26\" y=\"48\" width=\"92\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"72\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">25</text><text x=\"138\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">+</text><rect x=\"158\" y=\"48\" width=\"92\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"204\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">18</text><line x1=\"260\" y1=\"79\" x2=\"296\" y2=\"79\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"304,79 296,82.6 296,75.4\" fill=\"#16a34a\"/><circle cx=\"340\" cy=\"79\" r=\"22\" fill=\"#16a34a\"/><polyline points=\"330.1,79 337.8,87.36 350.56,71.3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"164\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Gộp lại = Cộng</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Combine = Add</text></g></svg>",
   "alt": {
    "vi": "Hai giỏ cam 25 và 18 gộp thành phép cộng",
    "en": "Two orange baskets 25 and 18 combined by addition"
   }
  },
  "r-top": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"42\" width=\"376\" height=\"136\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dòng đầu chưa chắc nhiều nhất</text><text class=\"en\" x=\"200\" y=\"130\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">First row may not be most</text></g></svg>",
   "alt": {
    "vi": "Khung trắng ghi: Dòng đầu chưa chắc nhiều nhất",
    "en": "White box reading: First row may not be most"
   }
  },
  "r-guess": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"48\" width=\"126\" height=\"98\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"91\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 | 18</text><circle cx=\"91\" cy=\"124\" r=\"14\" fill=\"#16a34a\"/><polyline points=\"84.7,124 89.6,129.32 97.72,119.1\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"290\" cy=\"88\" rx=\"44\" ry=\"24\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"88\" r=\"18\" fill=\"#dc2626\"/><line x1=\"283\" y1=\"81\" x2=\"297\" y2=\"95\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"297\" y1=\"81\" x2=\"283\" y2=\"95\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chỉ đọc bảng</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Read table only</text></g></svg>",
   "alt": {
    "vi": "Bảng số liệu bên cạnh đám mây gạch chéo: chỉ đọc số trong bảng",
    "en": "Data table beside crossed-out cloud: read table only"
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-table-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Muốn trả lời mỗi câu hỏi về bảng số liệu, con dùng phép cộng, phép trừ hay so sánh?",
     "en": "To answer each question about a data table, do you add, subtract, or compare?"
    },
    "explain": {
     "vi": "Hỏi tất cả thì cộng, hỏi hơn kém thì trừ, hỏi nhiều nhất hay ít nhất thì so sánh cả cột.",
     "en": "Add for totals, subtract for differences, and compare the whole column for most or fewest."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Cộng (+)",
       "en": "Add"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Trừ (−)",
       "en": "Subtract"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "So sánh",
       "en": "Compare"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Cả hai tổ?",
       "en": "Total trees of both?"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"70\" rx=\"84\" ry=\"50\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.2\"/><circle cx=\"48\" cy=\"58\" r=\"13\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><rect x=\"45\" y=\"71\" width=\"6\" height=\"18\" fill=\"#78350f\"/><circle cx=\"74\" cy=\"58\" r=\"13\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><rect x=\"71\" y=\"71\" width=\"6\" height=\"18\" fill=\"#78350f\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">+</text><circle cx=\"126\" cy=\"58\" r=\"13\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><rect x=\"123\" y=\"71\" width=\"6\" height=\"18\" fill=\"#78350f\"/><circle cx=\"152\" cy=\"58\" r=\"13\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><rect x=\"149\" y=\"71\" width=\"6\" height=\"18\" fill=\"#78350f\"/></svg>",
      "alt": {
       "vi": "Hai nhóm cây gộp chung với dấu cộng",
       "en": "Two tree groups joined with plus sign"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hỏi cả hai hay tất cả bao nhiêu thì con gộp lại bằng phép cộng.",
       "en": "Asking for both or all together means adding the numbers."
      }
     },
     {
      "text": {
       "vi": "Hơn bao nhiêu?",
       "en": "How many more in Team 3?"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"34\" height=\"88\" rx=\"6\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"104\" y=\"58\" width=\"34\" height=\"54\" rx=\"6\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"158\" y1=\"31\" x2=\"158\" y2=\"51\" stroke=\"#1e293b\" stroke-width=\"3\"/><polygon points=\"158,24 154.9,31 161.2,31\" fill=\"#1e293b\"/><polygon points=\"158,58 154.9,51 161.2,51\" fill=\"#1e293b\"/><text x=\"174\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">?</text></svg>",
      "alt": {
       "vi": "Hai cột cao thấp với mũi tên chỉ phần chênh lệch",
       "en": "Two bars with arrow showing difference"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hỏi nhiều hơn hay ít hơn bao nhiêu thì con lấy số lớn trừ số bé.",
       "en": "Asking how many more means subtracting the smaller from the larger."
      }
     },
     {
      "text": {
       "vi": "Tổ ít nhất?",
       "en": "Which team has fewest?"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"44\" width=\"50\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"39\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">14</text><rect x=\"75\" y=\"44\" width=\"50\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">10</text><rect x=\"136\" y=\"44\" width=\"50\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"161\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">16</text></svg>",
      "alt": {
       "vi": "Ba ô số 14, 10, 16 để so sánh",
       "en": "Three number boxes 14, 10, 16 to compare"
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Tìm nhiều nhất hay ít nhất thì con so sánh tất cả các số trong bảng.",
       "en": "Finding most or fewest means comparing all numbers in the table."
      }
     },
     {
      "text": {
       "vi": "Tổng cả lớp?",
       "en": "Total class votes?"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"84\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"24\" y=\"72\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"24\" y=\"60\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"30\" y1=\"68\" x2=\"56\" y2=\"68\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"30\" y1=\"75\" x2=\"50\" y2=\"75\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><rect x=\"80\" y=\"84\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"80\" y=\"70\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"80\" y=\"56\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"80\" y=\"42\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"86\" y1=\"50\" x2=\"112\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"86\" y1=\"57\" x2=\"106\" y2=\"57\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><rect x=\"136\" y=\"84\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"136\" y=\"72\" width=\"40\" height=\"22\" rx=\"3\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"142\" y1=\"80\" x2=\"168\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"142\" y1=\"87\" x2=\"162\" y2=\"87\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/></svg>",
      "alt": {
       "vi": "Ba chồng phiếu gộp lại có dấu hỏi",
       "en": "Three vote stacks combined with question mark"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Tính tổng cả lớp thì con cộng hết các mục lại với nhau.",
       "en": "To find the class total, add every group together."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-compare-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn lớp theo số quyển sách góp được, từ ít nhất đến nhiều nhất.",
     "en": "Order the four classes by donated books, from fewest to most."
    },
    "explain": {
     "vi": "So sánh hàng chục trước rồi đến hàng đơn vị: 18 < 24 < 29 < 35.",
     "en": "To order table data, compare tens then ones: 18 < 24 < 29 < 35."
    },
    "items": [
     {
      "text": {
       "vi": "Lớp 3B: 18 quyển",
       "en": "Class 3B: 18 books"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">18</text></svg>",
      "alt": {
       "vi": "Chồng sách thấp ghi 18",
       "en": "Short stack of 18 books"
      }
     },
     {
      "text": {
       "vi": "Lớp 3A: 24 quyển",
       "en": "Class 3A: 24 books"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">24</text></svg>",
      "alt": {
       "vi": "Chồng sách vừa ghi 24",
       "en": "Medium stack of 24 books"
      }
     },
     {
      "text": {
       "vi": "Lớp 3D: 29 quyển",
       "en": "Class 3D: 29 books"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">29</text></svg>",
      "alt": {
       "vi": "Chồng sách cao hơn ghi 29",
       "en": "Taller stack of 29 books"
      }
     },
     {
      "text": {
       "vi": "Lớp 3C: 35 quyển",
       "en": "Class 3C: 35 books"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">35</text></svg>",
      "alt": {
       "vi": "Chồng sách cao nhất ghi 35",
       "en": "Tallest stack of 35 books"
      }
     }
    ],
    "wrongFeedback": {
     "vi": "So sánh hàng chục trước: 18 có 1 chục nên là số bé nhất.",
     "en": "Compare tens first: 18 has 1 ten, so it is the smallest."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Tổ 1 trồng 12 cây, Tổ 2 trồng 18 cây. Khôi đoán hôm qua trời nắng to. Khôi đúng hay sai? Vì sao?",
   "en": "The table shows Team 1 planted 12 trees and Team 2 planted 18. Khoi says: \"Team 2 planted more so yesterday was sunny.\" Is Khoi right? Why?"
  },
  "points": [
   {
    "vi": "Khôi nói sai vì bảng không ghi thông tin về thời tiết.",
    "en": "Khoi is wrong because the table shows no weather data."
   },
   {
    "vi": "Nhận xét chỉ được dựa đúng vào số liệu có trong bảng.",
    "en": "Conclusions must use only numbers shown in the table."
   }
  ],
  "model": {
   "vi": "Khôi nói sai. Bảng chỉ ghi số cây mỗi tổ trồng, không hề ghi trời nắng hay mưa. Con chỉ được nhận xét đúng theo số liệu có trong bảng thôi.",
   "en": "Khoi is wrong. The table only shows tree counts, not sunny or rainy weather. We can only make conclusions from data actually in the table."
  },
  "explain": {
   "vi": "Bảng số liệu chỉ cho biết điều được ghi lại, không tự suy đoán nguyên nhân bên ngoài.",
   "en": "A data table only tells what is recorded and cannot prove outside causes."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"28\" y=\"48\" width=\"186\" height=\"120\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"28\" y1=\"108\" x2=\"214\" y2=\"108\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"86\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 1</text><text class=\"en en-swap\" x=\"86\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 1</text></g><text x=\"172\" y=\"86\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">12</text><g class=\"bi-svg\"><text class=\"vi\" x=\"86\" y=\"146\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổ 2</text><text class=\"en en-swap\" x=\"86\" y=\"146\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Team 2</text></g><text x=\"172\" y=\"146\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">18</text><circle cx=\"296\" cy=\"98\" r=\"24\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"324.0\" y1=\"98.0\" x2=\"331.0\" y2=\"98.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"315.8\" y1=\"117.8\" x2=\"320.7\" y2=\"122.7\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"296.0\" y1=\"126.0\" x2=\"296.0\" y2=\"133.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"276.2\" y1=\"117.8\" x2=\"271.3\" y2=\"122.7\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"268.0\" y1=\"98.0\" x2=\"261.0\" y2=\"98.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"276.2\" y1=\"78.2\" x2=\"271.3\" y2=\"73.3\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"296.0\" y1=\"70.0\" x2=\"296.0\" y2=\"63.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"315.8\" y1=\"78.2\" x2=\"320.7\" y2=\"73.3\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"354\" cy=\"152\" r=\"22\" fill=\"#ea580c\"/><text x=\"354\" y=\"160\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng số cây Tổ 1 và Tổ 2 cạnh ông mặt trời và dấu hỏi",
    "en": "Table of trees for Teams 1 and 2 beside sun and question mark"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
