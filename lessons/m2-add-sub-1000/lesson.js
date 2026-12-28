/* [Gemini] m2-add-sub-1000 · Cộng, trừ trong phạm vi 1 000 (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Số và phép tính" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức).
 * Phạm vi: số đến 1 000, mỗi phép tính có nhớ nhiều nhất một lần, kết quả từ 0 tới 1 000.
 * Không dùng chữ "mượn" theo kiểu mẹo; diễn đạt là "đổi 1 chục thành 10 đơn vị".
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['m2-add-sub-1000/blocks'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function numCard(valVi, valEn) {
    var v = String(valVi), e = valEn !== undefined ? String(valEn) : v;
    var sz = v.length > 4 ? 38 : 48;
    return pic(A.sw(80, 74, v, e, { size: sz, weight: 800, fill: INK }));
  }

  /* Written 3-digit column sum/diff */
  function col3(xRight, yTop, top, bot, sign, res, opts) {
    var o = opts || {};
    var sz = o.size || 32, dx = sz * 0.65, dy = sz * 1.08, out = '';
    function row(str, yy, fill, shift) {
      var s = String(str);
      for (var i = 0; i < s.length; i++) {
        var cx = xRight - (s.length - 1 - i + (shift || 0)) * dx;
        out += T(cx, yy, s[i], s[i], { size: sz, weight: 800, fill: fill || INK });
      }
    }
    row(top, yTop, INK, 0);
    row(bot, yTop + dy, o.botFill || INK, o.botShift || 0);
    var signOff = Math.max(3.65, String(bot).length + (o.botShift || 0) + 0.65);
    out += T(xRight - signOff * dx, yTop + dy, sign, sign, { size: sz, weight: 800, fill: INK });
    out += '<line x1="' + (xRight - (signOff + 0.45) * dx) + '" y1="' + (yTop + dy + 10) + '" x2="' + (xRight + dx * 0.55) + '" y2="' + (yTop + dy + 10) + '" stroke="' + INK + '" stroke-width="3"/>';
    if (res !== '' && res !== null && res !== undefined) {
      row(res, yTop + 2 * dy + 6, o.resFill || INK, 0);
    }
    return out;
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: 325 + 147 countable blocks (4 flats, 6 rods, 12 cubes)
  var figHook = card(
    A.sw(75, 30, 'Trăm', 'Hundreds', { size: 22, weight: 800, fill: INK }) +
    A.sw(201, 30, 'Chục', 'Tens', { size: 22, weight: 800, fill: INK }) +
    A.sw(326, 30, 'Đơn vị', 'Ones', { size: 22, weight: 800, fill: INK }) +
    A.drawMatBlocks([[3, 2, 5, '#fdba74'], [1, 4, 7, '#93c5fd']], 42, 146) +
    T(200, 222, '325 + 147 = ?', '325 + 147 = ?', { size: 32, weight: 800, fill: INK }), 238);

  // Why Chain 1: Place value 234 & column addition 148 + 125 = 273
  var chainPlace = card(
    A.sw(75, 30, 'Trăm', 'Hundreds', { size: 22, weight: 800, fill: INK }) +
    A.sw(201, 30, 'Chục', 'Tens', { size: 22, weight: 800, fill: INK }) +
    A.sw(326, 30, 'Đơn vị', 'Ones', { size: 22, weight: 800, fill: INK }) +
    A.drawMatBlocks([[2, 3, 4, '#fdba74']], 42, 128) +
    T(200, 204, '234 = 200 + 30 + 4', '234 = 200 + 30 + 4', { size: 28, weight: 800, fill: BLUE }), 224);

  var chainAddCarry = card(
    col3(148, 56, 148, 125, '+', 273, { size: 34, resFill: GREEN }) +
    T(292, 58, '8 + 5 = 13', '8 + 5 = 13', { size: 26, weight: 800, fill: INK }) +
    T(292, 106, 'Viết 3, nhớ 1', 'Write 3, carry 1', { size: 22, weight: 800, fill: ORANGE }) +
    T(292, 164, 'Kết quả: 273', 'Total: 273', { size: 24, weight: 800, fill: GREEN }), 206);

  // Check 1 (w-add): 254 + 138 countable blocks (3 flats, 8 rods, 12 cubes)
  var figCheckAdd = card(
    A.sw(75, 30, 'Trăm', 'Hundreds', { size: 22, weight: 800, fill: INK }) +
    A.sw(201, 30, 'Chục', 'Tens', { size: 22, weight: 800, fill: INK }) +
    A.sw(326, 30, 'Đơn vị', 'Ones', { size: 22, weight: 800, fill: INK }) +
    A.drawMatBlocks([[2, 5, 4, '#fdba74'], [1, 3, 8, '#93c5fd']], 42, 146) +
    T(200, 222, '254 + 138 = ?', '254 + 138 = ?', { size: 32, weight: 800, fill: INK }), 238);

  // Why Chain 2: Regrouping in subtraction (342 - 117 = 225) & estimating by hundreds (395 + 102 ~ 500)
  var chainSubRegroup = card(
    col3(148, 56, 342, 117, '−', 225, { size: 34, resFill: GREEN }) +
    T(292, 56, 'Đổi 1 chục', 'Swap 1 ten', { size: 24, weight: 800, fill: BLUE }) +
    T(292, 118, '12 − 7 = 5', '12 − 7 = 5', { size: 26, weight: 800, fill: INK }) +
    T(292, 164, 'Còn 3 − 1 = 2', '3 − 1 = 2 tens', { size: 22, weight: 800, fill: GREEN }), 206);

  var chainEstimate = card(
    '<rect x="20" y="24" width="360" height="66" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>' +
    T(200, 68, '395 + 102', '395 + 102', { size: 34, weight: 800, fill: INK }) +
    '<rect x="20" y="106" width="360" height="72" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.2"/>' +
    T(200, 146, 'Gần 400 + 100 = 500', 'Near 400 + 100 = 500', { size: 24, weight: 800, fill: GREEN }), 196);

  // Check 2 (w-sub): 452 - 126 countable blocks (4 flats, 5 rods, 2 cubes)
  var figCheckSub = card(
    A.sw(75, 30, 'Trăm', 'Hundreds', { size: 22, weight: 800, fill: INK }) +
    A.sw(201, 30, 'Chục', 'Tens', { size: 22, weight: 800, fill: INK }) +
    A.sw(326, 30, 'Đơn vị', 'Ones', { size: 22, weight: 800, fill: INK }) +
    A.drawMatBlocks([[4, 5, 2, '#fdba74']], 42, 146) +
    T(200, 222, '452 − 126 = ?', '452 − 126 = ?', { size: 32, weight: 800, fill: INK }), 238);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + col3(132, 48, 234, 12, '+', '', { size: 24 }) + T(104, 150, 'Thẳng cột', 'Line up', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + col3(322, 48, 148, 125, '+', 273, { size: 24 }) + T(296, 150, 'Đổi 10 lấy 1', 'Swap 10 for 1', { size: 22, weight: 800, fill: BLUE });
    s += b(14, 204) + col3(132, 238, 342, 117, '−', 225, { size: 24 }) + T(104, 340, 'Đổi 1 chục', 'Swap 1 ten', { size: 22, weight: 800, fill: ORANGE });
    s += b(206, 204) + T(296, 276, '400 + 100', '400 + 100', { size: 26, weight: 800, fill: GREEN }) + T(296, 340, 'Ước lượng', 'Estimate', { size: 22, weight: 800, fill: GREEN });
    return card(s, 396);
  })();

  var kpAlign = card(col3(136, 54, 234, 12, '+', 246, { size: 28 }) + T(286, 74, 'Đặt thẳng cột', 'Line up columns', { size: 24, weight: 800, fill: BLUE }) + T(286, 138, 'tính từ phải', 'right to left', { size: 24, weight: 800, fill: INK }), 190);
  var kpCarry = card(col3(136, 54, 148, 125, '+', 273, { size: 28 }) + T(286, 74, 'Đủ 10 đổi 1', '10 swaps for 1', { size: 24, weight: 800, fill: ORANGE }) + T(286, 138, 'sang hàng trái', 'next place left', { size: 24, weight: 800, fill: INK }), 190);
  var kpRegroup = card(col3(136, 54, 342, 117, '−', 225, { size: 28 }) + T(286, 74, 'Thiếu đơn vị:', 'Short of ones:', { size: 24, weight: 800, fill: GREEN }) + T(286, 138, 'đổi 1 chục', 'swap 1 ten', { size: 24, weight: 800, fill: INK }), 190);
  var kpEst = card(T(96, 102, '400 + 100', '400 + 100', { size: 26, weight: 800, fill: PURPLE }) + T(286, 74, 'Ước lượng tròn', 'Round hundreds', { size: 24, weight: 800, fill: PURPLE }) + T(286, 138, 'kiểm kết quả', 'check answers', { size: 24, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): Lan's slate 563 - 219 = 354 (neutral colour, no colour hinting)
  var figP1 = card(
    '<rect x="40" y="16" width="320" height="176" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    col3(244, 62, 563, 219, '−', 354, { size: 36 }), 208);

  // Practice 2 (what-if): 462 + 150 countable blocks (5 flats, 11 rods, 2 cubes)
  var figP2 = card(
    A.sw(75, 30, 'Trăm', 'Hundreds', { size: 22, weight: 800, fill: INK }) +
    A.sw(201, 30, 'Chục', 'Tens', { size: 22, weight: 800, fill: INK }) +
    A.sw(326, 30, 'Đơn vị', 'Ones', { size: 22, weight: 800, fill: INK }) +
    A.drawMatBlocks([[4, 6, 2, '#fdba74'], [1, 5, 0, '#93c5fd']], 42, 146) +
    T(200, 222, '462 + 150 = ?', '462 + 150 = ?', { size: 32, weight: 800, fill: INK }), 238);

  // Practice 3 (connect): 425 + 34 waiting to place 34
  var figP3 = card(
    col3(196, 66, 425, '', '+', '', { size: 40 }) +
    T(308, 108, '34', '34', { size: 42, weight: 800, fill: BLUE }), 200);

  // Practice 4 (compute): Estimate 392 + 205
  var figP4 = card(
    '<rect x="28" y="34" width="344" height="118" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.6"/>' +
    T(200, 106, '392 + 205', '392 + 205', { size: 42, weight: 800, fill: INK }), 186);

  // Apply 1 (real-world): Library books 345 + 238 countable blocks (5 flats, 7 rods, 13 cubes)
  var figA1 = card(
    A.sw(75, 30, 'Trăm', 'Hundreds', { size: 22, weight: 800, fill: INK }) +
    A.sw(201, 30, 'Chục', 'Tens', { size: 22, weight: 800, fill: INK }) +
    A.sw(326, 30, 'Đơn vị', 'Ones', { size: 22, weight: 800, fill: INK }) +
    A.drawMatBlocks([[3, 4, 5, '#fdba74'], [2, 3, 8, '#93c5fd']], 42, 146) +
    T(200, 222, '345 + 238 = ?', '345 + 238 = ?', { size: 32, weight: 800, fill: INK }), 238);

  // Apply 2 (real-world): School hall 641 chairs, take 217 out
  var figA2 = card(
    '<rect x="26" y="24" width="160" height="140" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>' +
    T(106, 78, '641', '641', { size: 38, weight: 800, fill: INK }) +
    T(106, 128, 'Có tất cả', 'In total', { size: 22, weight: 800, fill: '#475569' }) +
    '<rect x="214" y="24" width="160" height="140" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>' +
    T(294, 78, '− 217', '− 217', { size: 38, weight: 800, fill: INK }) +
    T(294, 128, 'Mang ra sân', 'Taken out', { size: 22, weight: 800, fill: '#475569' }), 190);

  /* ---------- Option Pictures (160 x 120, matching captions, neutral style) ---------- */
  var optErrOnes = pic(T(80, 58, '9 − 3', '9 − 3', { size: 36, weight: 800, fill: INK }) + A.sw(80, 98, 'Đơn vị', 'Ones', { size: 24, weight: 800, fill: '#475569' }));
  var optErrTens = pic(A.sw(80, 58, '6 chục', '6 tens', { size: 32, weight: 800, fill: INK }) + A.sw(80, 98, 'Để nguyên', 'Unchanged', { size: 24, weight: 800, fill: '#475569' }));
  var optErrAlign = pic(col3(114, 38, 563, 219, '−', '', { size: 22, botShift: 1 }));

  var optSwap100 = pic((function () { var o = ''; for (var i = 0; i < 10; i++) o += A.rod(10 + (i % 5) * 11, 18 + Math.floor(i / 5) * 44, 8, 38, '#fdba74'); return o; })() + KL.svg.arrow(70, 60, 92, 60, INK) + A.flat(100, 36, 48, '#fdba74'));
  var optWrite11 = pic(T(80, 58, '5 11 2', '5 11 2', { size: 34, weight: 800, fill: INK }) + A.sw(80, 98, 'Cột chục 11', 'Tens: 11', { size: 24, weight: 800, fill: '#475569' }));
  var optDrop1 = pic(T(80, 74, '512', '512', { size: 44, weight: 800, fill: INK }));

  function alignOpt(shift) {
    return pic(col3(116, 40, 425, 34, '+', '', { size: 26, botShift: shift }));
  }

  var lesson = {
    id: 'm2-add-sub-1000',
    version: 1,
    minutes: 15,
    summary: q('Đặt thẳng cột trăm, chục, đơn vị; tính từ phải sang trái; đủ 10 thì đổi 1 hàng bên trái và ước lượng tròn trăm để kiểm tra.', 'Line up hundreds, tens and ones; work right to left; swap 10 for 1 next left and estimate with hundreds to check.'),
    terms: [
      { vi: 'hàng trăm', en: 'hundreds', note: q('Mười chục gộp lại thành một trăm.', 'Ten tens grouped together make one hundred.') },
      { vi: 'đổi 1 chục thành 10 đơn vị', en: 'regroup 1 ten into 10 ones', note: q('Khi cột đơn vị không đủ để trừ, tách một thanh chục thành mười khối đơn vị.', 'When ones are too few to subtract, trade one ten rod for ten ones cubes.') },
      { vi: 'ước lượng', en: 'estimate', note: q('Làm tròn về số tròn trăm để nhẩm nhanh kết quả hợp lí.', 'Round to the nearest hundred to check if an answer makes sense.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cộng trừ trong phạm vi 1000 Toán lớp 2', 'Add and subtract within 1000 Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 cộng trừ trong phạm vi 1000') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cộng trừ số có ba chữ số (tiếng Anh)', 'Three digit addition and subtraction regrouping grade 2'), url: searchUrl('three digit addition subtraction regrouping grade 2 base ten') }
    ],
    steps: {
      hook: {
        scenario: q('Kệ trên có 325 quyển truyện, kệ dưới có 147 quyển truyện.', 'The top shelf has 325 books and the bottom shelf has 147 books.'),
        figure: { svg: figHook, alt: q('Bảng ba cột biểu diễn 325 cộng 147 bằng 4 tấm trăm, 6 thanh chục và 12 khối đơn vị.', 'Place-value mat for 325 plus 147 with 4 flats, 6 rods and 12 cubes.') },
        prompt: q('Cả hai kệ có tất cả bao nhiêu quyển truyện?', 'How many books are on both shelves altogether?'),
        options: [
          { text: q('462 quyển', '462 books'), svg: numCard(462), alt: q('Thẻ số 462.', 'Number card 462.') },
          { text: q('472 quyển', '472 books'), svg: numCard(472), alt: q('Thẻ số 472.', 'Number card 472.') },
          { text: q('4 612 quyển', '4,612 books'), svg: numCard('4 612', '4,612'), alt: q('Thẻ số 4 612.', 'Number card 4,612.') }
        ],
        answer: 1,
        reveal: q('472 quyển. 5 cộng 7 bằng 12 đơn vị, đổi 10 đơn vị thành 1 chục nên cột chục là 7.', '472 books. 5 plus 7 is 12 ones; swap 10 ones for 1 ten, making 7 tens.')
      },
      explore: {
        intro: q('Con gộp khối, đổi 10 lấy 1 rồi ước lượng tổng với 500.', 'Combine blocks, swap 10 for 1, then estimate the total against 500.'),
        widget: 'm2-add-sub-1000/blocks',
        tasks: [
          { id: 'combine-swap', text: q('Bấm Gộp cột rồi bấm Đổi 10 lấy 1 để ra kết quả phép cộng.', 'Tap Combine then Swap 10 for 1 to complete the sum.'), auto: true },
          { id: 'predict-est', text: q('Mục Đoán trước: so sánh tổng 318 cộng 209 với 500 rồi bấm Tính thử.', 'Predict tab: compare 318 plus 209 with 500, then tap Calculate.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đặt thẳng cột và cộng có nhớ', 'Line up columns and carry'), items: [
            { text: q('Mỗi chữ số đứng đúng cột trăm, chục, đơn vị.', 'Each digit stands in hundreds, tens or ones.'), svg: chainPlace, alt: q('Số 234 gồm 2 tấm trăm, 3 thanh chục và 4 khối đơn vị.', 'Number 234 shown as 2 flats, 3 rods and 4 cubes.') },
            { text: q('Đủ 10 đơn vị thì đổi thành 1 chục.', 'Ten ones swap into one ten on the left.'), svg: chainAddCarry, alt: q('Phép cộng cột 148 cộng 125 bằng 273, có nhớ 1 sang hàng chục.', 'Column sum 148 plus 125 equals 273 with carry 1 to tens.') }
          ] },
          { type: 'check', question: {
            id: 'w-add', type: 'mcq',
            prompt: q('Kết quả của phép cộng 254 + 138 là bao nhiêu?', 'What is the total of 254 + 138?'),
            figure: { svg: figCheckAdd, alt: q('Bảng ba cột biểu diễn 254 cộng 138 gồm 3 tấm trăm, 8 thanh chục và 12 khối đơn vị.', 'Place-value mat for 254 plus 138 with 3 flats, 8 rods and 12 cubes.') },
            options: [
              { text: q('392', '392'), svg: numCard(392), alt: q('Thẻ số 392.', 'Number card 392.'), correct: true, feedback: q('Đúng rồi. 4 cộng 8 bằng 12 viết 2 nhớ 1; 5 cộng 3 thêm 1 bằng 9.', 'Right. 4 plus 8 is 12, write 2 carry 1; 5 plus 3 plus 1 is 9.') },
              { text: q('382', '382'), svg: numCard(382), alt: q('Thẻ số 382.', 'Number card 382.'), feedback: q('Ở cột đơn vị có 12 khối. Con đã đổi 10 khối sang cột chục chưa?', 'The ones column has 12 cubes. Did you swap 10 cubes into the tens?') },
              { text: q('3 812', '3,812'), svg: numCard('3 812', '3,812'), alt: q('Thẻ số 3 812.', 'Number card 3,812.'), feedback: q('Mỗi cột chỉ viết một chữ số. 12 đơn vị thì giữ mấy ở cột đơn vị?', 'Each column holds one digit. From 12 ones, how many stay in ones?') }
            ],
            explain: q('Cộng từ phải sang trái: 4 + 8 = 12 viết 2 nhớ 1; 5 + 3 + 1 = 9; tổng là 392.', 'Work right to left: 4 + 8 = 12, carry 1; 5 + 3 + 1 = 9; 2 + 1 = 3. Total 392.')
          } },
          { type: 'callout', kind: 'myth', text: q('Khi trừ không đủ đơn vị, đừng lấy chữ số dưới trừ chữ số trên. Hãy đổi 1 chục trước.', 'When ones are too few, don\'t take the top digit from the bottom one. Swap 1 ten first.') },
          { type: 'chain', title: q('Đổi 1 chục khi trừ và ước lượng', 'Regrouping and estimating'), items: [
            { text: q('Đổi 1 chục lấy 10 đơn vị rồi trừ tiếp.', 'Swap 1 ten into 10 ones, then subtract.'), svg: chainSubRegroup, alt: q('Phép trừ cột 342 trừ 117 bằng 225, đổi 1 chục thành 10 đơn vị.', 'Column subtraction 342 minus 117 equals 225 by swapping 1 ten.') },
            { text: q('Ước lượng theo số tròn trăm để soát nhanh.', 'Estimate with round hundreds to check fast.'), svg: chainEstimate, alt: q('Ước lượng 395 cộng 102 gần bằng 400 cộng 100 là 500.', 'Estimating 395 plus 102 as near 400 plus 100 equals 500.') }
          ] },
          { type: 'check', question: {
            id: 'w-sub', type: 'mcq',
            prompt: q('Kết quả của phép trừ 452 − 126 là bao nhiêu?', 'What is 452 − 126?'),
            figure: { svg: figCheckSub, alt: q('Bảng ba cột biểu diễn số 452 gồm 4 tấm trăm, 5 thanh chục và 2 khối đơn vị.', 'Place-value mat showing 452 with 4 flats, 5 rods and 2 cubes.') },
            options: [
              { text: q('334', '334'), svg: numCard(334), alt: q('Thẻ số 334.', 'Number card 334.'), feedback: q('2 đơn vị có đủ trừ 6 không? Con cần đổi 1 chục thành 10 đơn vị trước nhé.', 'Are 2 ones enough to take 6? Swap 1 ten into 10 ones first.') },
              { text: q('336', '336'), svg: numCard(336), alt: q('Thẻ số 336.', 'Number card 336.'), feedback: q('Sau khi đổi 1 thanh chục từ 5 thanh, cột chục chỉ còn mấy thanh?', 'After swapping 1 rod from 5 tens, how many tens rods are left?') },
              { text: q('326', '326'), svg: numCard(326), alt: q('Thẻ số 326.', 'Number card 326.'), correct: true, feedback: q('Đúng rồi. Đổi 1 chục: 12 trừ 6 bằng 6; còn 4 chục trừ 2 chục bằng 2 chục.', 'Right. Swap 1 ten: 12 minus 6 is 6; 4 tens minus 2 tens is 2 tens.') }
            ],
            explain: q('Đổi 1 chục sang 10 đơn vị, còn 4 chục; trừ từng cột được 326.', 'Swap 1 ten into 10 ones, leaving 4 tens; subtracting each column gives 326.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: đặt thẳng cột, đổi 10 lấy 1 khi cộng, đổi 1 chục khi trừ và ước lượng tròn trăm.', 'Four boxes: line up columns, swap 10 for 1 when adding, swap 1 ten when subtracting, estimate.') },
        keyPoints: [
          { text: q('Đặt thẳng cột, tính từ phải.', 'Line up, work right to left.'), svg: kpAlign, alt: q('Đặt tính thẳng cột 234 cộng 12.', 'Aligned column sum 234 plus 12.') },
          { text: q('Đủ 10 đổi 1 hàng trái.', 'Swap 10 for 1 next left.'), svg: kpCarry, alt: q('Phép cộng có nhớ 148 cộng 125.', 'Addition with carry 148 plus 125.') },
          { text: q('Thiếu đơn vị đổi 1 chục.', 'Short of ones: swap 1 ten.'), svg: kpRegroup, alt: q('Phép trừ đổi 1 chục 342 trừ 117.', 'Subtraction regrouping 342 minus 117.') },
          { text: q('Ước lượng tròn trăm để soát.', 'Estimate hundreds to check.'), svg: kpEst, alt: q('Ước lượng bằng 400 cộng 100.', 'Estimating with 400 plus 100.') }
        ],
        links: [
          { lesson: 'm2-add-sub-100', note: q('Quy tắc đổi 10 lấy 1 và đổi 1 chục giống hệt khi tính trong phạm vi 100, chỉ thêm cột trăm.', 'Swapping 10 for 1 works just like within 100, with a hundreds column added.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan tính 563 − 219 = 354. Lan sai ở bước nào?', 'Lan worked out 563 − 219 = 354. Which step went wrong?'),
            figure: { svg: figP1, alt: q('Phép trừ cột 563 trừ 219 ghi kết quả 354.', 'Column subtraction 563 minus 219 written with answer 354.') },
            options: [
              { text: q('Lấy 9 trừ 3 đơn vị', 'Did 9 minus 3 in ones'), svg: optErrOnes, alt: q('Phép tính 9 trừ 3 ở cột đơn vị.', 'Calculation 9 minus 3 in the ones column.'), feedback: q('9 trừ 3 bằng mấy? Con xem cột đơn vị Lan có viết số đó không.', 'What is 9 minus 3? Is that the digit Lan wrote in the ones?') },
              { text: q('Đổi chục mà chưa bớt', 'Did not reduce the tens'), svg: optErrTens, alt: q('Cột chục vẫn để nguyên 6 chục.', 'The tens column still showing 6 tens.'), correct: true, feedback: q('Đúng rồi. Lan đổi 1 chục lấy 10 đơn vị nhưng quên bớt 6 chục thành 5 chục.', 'Right. Lan swapped 1 ten for 10 ones but forgot to reduce 6 tens to 5 tens.') },
              { text: q('Đặt lệch cột hàng trăm', 'Hundreds column misaligned'), svg: optErrAlign, alt: q('Phép trừ đặt lệch số 219 sang trái một cột.', 'Subtraction with 219 shifted one column left.'), feedback: q('Con nhìn phép đặt tính của Lan: hai số có ba chữ số đã thẳng từng cột chưa?', 'Look at Lan\'s columns: are the hundreds, tens and ones already lined up?') }
            ],
            explain: q('Sau khi đổi 1 chục từ 6 chục, cột chục còn 5 chục; 5 − 1 = 4 nên kết quả đúng là 344.', 'After swapping 1 ten from 6 tens, 5 tens remain; 5 − 1 = 4, so the answer is 344.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu cột chục gộp lại được 11 chục thì con làm gì tiếp?', 'If the tens column adds up to 11 tens, what do you do next?'),
            figure: { svg: figP2, alt: q('Bảng ba cột biểu diễn 462 cộng 150 gồm 5 tấm trăm, 11 thanh chục và 2 khối đơn vị.', 'Place-value mat for 462 plus 150 with 5 flats, 11 rods and 2 cubes.') },
            options: [
              { text: q('Đổi 10 chục lấy 1 trăm', 'Swap 10 tens for 1 hundred'), svg: optSwap100, alt: q('Mười thanh chục đổi thành một tấm trăm.', 'Ten tens rods swapped for one hundred flat.'), correct: true, feedback: q('Đúng rồi. 11 chục gồm 10 chục đổi thành 1 trăm và còn 1 chục, tổng là 612.', 'Right. 11 tens split into 1 hundred and 1 ten, giving 612.') },
              { text: q('Viết cả 11 vào cột chục', 'Write 11 in the tens place'), svg: optWrite11, alt: q('Viết số 11 vào giữa cột chục thành 5 11 2.', 'Writing 11 inside the tens column as 5 11 2.'), feedback: q('Mỗi cột chỉ chứa được một chữ số. 10 thanh chục đổi được gì ở cột bên trái?', 'Each column holds only one digit. What do 10 tens rods swap for?') },
              { text: q('Bỏ 10 chục rồi viết 1', 'Drop 10 tens and write 1'), svg: optDrop1, alt: q('Số 512 khi chưa đổi sang cột trăm.', 'Number 512 without carrying to hundreds.'), feedback: q('Con bỏ 10 thanh chục đi đâu rồi? Tổng có còn đủ khối không?', 'Where did the 10 tens rods go? Are all the blocks still counted?') }
            ],
            explain: q('Cột chục đủ 10 chục thì đổi thành 1 trăm và cộng thêm 1 vào cột trăm: 462 + 150 = 612.', 'When tens reach 10 or more, swap 10 tens for 1 hundred: 462 + 150 = 612.') },
          { id: 'p-align', type: 'mcq', kind: 'connect',
            prompt: q('Đặt tính 425 + 34, viết chữ số 4 thẳng dưới chữ số nào?', 'Writing 425 + 34 in columns: which digit does the 4 sit under?'),
            figure: { svg: figP3, alt: q('Phép cộng cột có số 425 ở trên và số 34 đang chờ đặt vào đúng cột.', 'Column sum with 425 on top and 34 waiting to be lined up.') },
            options: [
              { text: q('Thẳng dưới chữ số 4', 'Under the digit 4'), svg: alignOpt(2), alt: q('Số 34 đặt lệch sang trái tận cột trăm.', 'Number 34 shifted far left under hundreds.'), feedback: q('Chữ số 4 trong 425 thuộc hàng trăm. Chữ số 4 trong 34 thuộc hàng nào?', 'The 4 in 425 is hundreds. Which place is the 4 in 34?') },
              { text: q('Thẳng dưới chữ số 2', 'Under the digit 2'), svg: alignOpt(1), alt: q('Số 34 đặt lệch sang trái một cột dưới số 42.', 'Number 34 shifted one column left under 42.'), feedback: q('Chữ số 2 trong 425 là hàng chục, còn chữ số 4 trong 34 là hàng đơn vị. Hai hàng có cùng cột không?', 'The 2 in 425 is tens, while 4 in 34 is ones. Do they share a column?') },
              { text: q('Thẳng dưới chữ số 5', 'Under the digit 5'), svg: alignOpt(0), alt: q('Số 34 đặt thẳng cột: 4 dưới 5, 3 dưới 2.', 'Number 34 aligned properly: 4 under 5, 3 under 2.'), correct: true, feedback: q('Đúng rồi. 4 và 5 đều là hàng đơn vị nên đặt thẳng cột đơn vị, 3 dưới 2 ở cột chục.', 'Right. Both 4 and 5 are ones, so 4 goes under 5 and 3 under 2.') }
            ],
            explain: q('Khi hai số khác số chữ số, luôn đặt đơn vị thẳng đơn vị, chục thẳng chục.', 'When numbers have different lengths, always line up ones under ones and tens under tens.') },
          { id: 'p-est', type: 'mcq', kind: 'compute',
            prompt: q('Ước lượng nhanh: 392 + 205 gần số tròn trăm nào nhất?', 'Quick estimate: which hundred is 392 + 205 nearest to?'),
            figure: { svg: figP4, alt: q('Khung phép tính 392 cộng 205.', 'Box showing 392 plus 205.') },
            options: [
              { text: q('Gần 500 nhất', 'Nearest to 500'), svg: numCard(500), alt: q('Thẻ số 500.', 'Number card 500.'), feedback: q('392 rất gần 400, còn 205 gần 200. 400 cộng 200 bằng mấy trăm nhỉ?', '392 is close to 400 and 205 is close to 200. What is 400 plus 200?') },
              { text: q('Gần 600 nhất', 'Nearest to 600'), svg: numCard(600), alt: q('Thẻ số 600.', 'Number card 600.'), correct: true, feedback: q('Đúng rồi. 392 gần 400 và 205 gần 200 nên tổng gần 400 cộng 200 là 600.', 'Right. 392 is near 400 and 205 is near 200, so the total is near 600.') },
              { text: q('Gần 700 nhất', 'Nearest to 700'), svg: numCard(700), alt: q('Thẻ số 700.', 'Number card 700.'), feedback: q('392 chưa tới 400, còn 205 chỉ hơn 200 một chút. Tổng có lên tới 700 được không?', '392 is under 400 and 205 is just over 200. Can their sum reach 700?') }
            ],
            explain: q('Làm tròn 392 thành 400 và 205 thành 200: 400 + 200 = 600 (tổng thật là 597).', 'Round 392 to 400 and 205 to 200: 400 + 200 = 600 (exact sum is 597).') }
        ]
      },
      apply: {
        intro: q('Áp dụng cộng, trừ số có ba chữ số vào các việc quanh trường lớp.', 'Use three-digit addition and subtraction in school situations.'),
        questions: [
          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn trường có 345 cây cải, trồng thêm 238 cây. Tất cả mấy cây?', 'The school garden has 345 cabbages and plants 238 more. How many in total?'),
            figure: { svg: figA1, alt: q('Bảng ba cột biểu diễn 345 cộng 238 gồm 5 tấm trăm, 7 thanh chục và 13 khối đơn vị.', 'Place-value mat for 345 plus 238 with 5 flats, 7 rods and 13 cubes.') },
            options: [
              { text: q('583 cây', '583 cabbages'), svg: numCard(583), alt: q('Thẻ số 583.', 'Number card 583.'), correct: true, feedback: q('Đúng rồi. 5 cộng 8 bằng 13 viết 3 nhớ 1; 4 cộng 3 thêm 1 bằng 8; 3 cộng 2 bằng 5.', 'Right. 5 plus 8 is 13, carry 1; 4 plus 3 plus 1 is 8; 3 plus 2 is 5.') },
              { text: q('573 cây', '573 cabbages'), svg: numCard(573), alt: q('Thẻ số 573.', 'Number card 573.'), feedback: q('Cột đơn vị có 5 cộng 8 bằng 13 khối. Con nhớ đổi 10 khối sang cột chục nhé.', '5 plus 8 makes 13 ones cubes. Remember to swap 10 cubes to the tens.') },
              { text: q('593 cây', '593 cabbages'), svg: numCard(593), alt: q('Thẻ số 593.', 'Number card 593.'), feedback: q('4 chục cộng 3 chục rồi thêm 1 chục vừa đổi bằng mấy chục nhỉ?', 'What is 4 tens plus 3 tens plus the 1 swapped ten?') }
            ],
            explain: q('Gộp thêm thì làm phép cộng: 345 + 238 = 583 cây cải.', 'Adding more means addition: 345 + 238 = 583 cabbages.') },
          { id: 'a-chairs', type: 'mcq', kind: 'real-world',
            prompt: q('Trường có 641 ghế, mang 217 ghế ra sân. Còn lại mấy chiếc ghế?', 'School has 641 chairs and takes 217 outside. How many chairs remain?'),
            figure: { svg: figA2, alt: q('Khung bên trái ghi 641 ghế có tất cả, khung bên phải ghi trừ 217 ghế mang ra sân.', 'Left card shows 641 total chairs; right card shows minus 217 taken out.') },
            options: [
              { text: q('434 chiếc', '434 chairs'), svg: numCard(434), alt: q('Thẻ số 434.', 'Number card 434.'), feedback: q('Sau khi đổi 1 chục từ 4 chục để lấy 10 đơn vị, cột chục còn mấy chục?', 'After swapping 1 ten from 4 tens for 10 ones, how many tens remain?') },
              { text: q('436 chiếc', '436 chairs'), svg: numCard(436), alt: q('Thẻ số 436.', 'Number card 436.'), feedback: q('1 đơn vị không đủ trừ 7. Con đổi 1 chục thành 10 đơn vị rồi lấy 11 trừ 7 nhé.', '1 one cannot take 7. Swap 1 ten into 10 ones and work out 11 minus 7.') },
              { text: q('424 chiếc', '424 chairs'), svg: numCard(424), alt: q('Thẻ số 424.', 'Number card 424.'), correct: true, feedback: q('Đúng rồi. Đổi 1 chục: 11 trừ 7 bằng 4; còn 3 trừ 1 bằng 2; 6 trừ 2 bằng 4.', 'Right. Swap 1 ten: 11 minus 7 is 4; 3 minus 1 is 2; 6 minus 2 is 4.') }
            ],
            explain: q('Tìm phần còn lại làm phép trừ: 641 − 217 = 424 chiếc ghế.', 'To find what remains, subtract: 641 − 217 = 424 chairs.') }
        ],
        mission: q('Con hãy tự chọn hai số có ba chữ số, ước lượng tổng theo số tròn trăm trước rồi đặt tính kiểm tra lại nhé.', 'Pick two three-digit numbers, estimate their sum with round hundreds first, then calculate in columns to check.')
      },
      review: {
        cards: [
          { id: 'c-align3', front: q('Đặt tính cộng, trừ số có ba chữ số cần nhớ gì?', 'How should you line up three-digit sums?'), back: q('Đặt thẳng cột trăm, chục, đơn vị và tính từ phải sang trái.', 'Line up hundreds, tens and ones, and work right to left.'), figure: { svg: kpAlign, alt: q('Đặt tính thẳng cột.', 'Lined-up columns.') } },
          { id: 'c-ten-swap', front: q('10 đơn vị đổi được gì? 10 chục đổi được gì?', 'What do 10 ones swap for? What do 10 tens swap for?'), back: q('10 đơn vị đổi 1 chục; 10 chục đổi 1 trăm.', '10 ones make 1 ten; 10 tens make 1 hundred.'), figure: { svg: kpCarry, alt: q('Đổi 10 lấy 1.', 'Swap 10 for 1.') } },
          { id: 'c-sub-swap', front: q('Khi trừ mà cột đơn vị không đủ thì làm thế nào?', 'What if the ones column is too small to subtract?'), back: q('Đổi 1 chục thành 10 đơn vị, nhớ cột chục bớt đi 1.', 'Swap 1 ten into 10 ones, and reduce the tens by 1.'), figure: { svg: kpRegroup, alt: q('Đổi 1 chục khi trừ.', 'Swap 1 ten when subtracting.') } },
          { id: 'c-est-why', front: q('Ước lượng theo số tròn trăm giúp ích gì?', 'How does estimating with round hundreds help?'), back: q('Giúp kiểm tra nhanh xem kết quả tính ra có hợp lí không.', 'It quickly checks whether your calculated answer makes sense.'), figure: { svg: kpEst, alt: q('Ước lượng tròn trăm.', 'Round hundreds estimate.') } },
          { id: 'c-diff-len', front: q('Đặt tính 425 + 34, số 34 đặt thế nào?', 'How do you line up 425 + 34?'), back: q('Số 4 thẳng cột đơn vị dưới 5, số 3 thẳng cột chục dưới 2.', 'Put 4 under 5 in ones, and 3 under 2 in tens.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
